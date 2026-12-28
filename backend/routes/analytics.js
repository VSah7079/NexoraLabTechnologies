const express = require('express');
const router = express.Router();
const Visitor = require('../models/Visitor');
const { isMongoConnected, readDiskData, writeDiskData } = require('../utils/storage');

// Simple in-memory IP geo cache to avoid repeating lookups
const geoCache = new Map();
const MAX_DISK_VISITORS = 2000;

const parseUserAgent = (ua = '') => {
  const s = ua.toLowerCase();

  let device = 'Desktop';
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(ua)) device = 'Tablet';
  else if (/mobile|iphone|ipod|android|blackberry|iemobile|opera mini/i.test(ua)) device = 'Mobile';

  let os = 'Other';
  if (s.includes('windows')) os = 'Windows';
  else if (s.includes('android')) os = 'Android';
  else if (s.includes('iphone') || s.includes('ipad') || s.includes('ios')) os = 'iOS';
  else if (s.includes('mac os') || s.includes('macintosh')) os = 'macOS';
  else if (s.includes('linux')) os = 'Linux';

  let browser = 'Other';
  if (s.includes('edg/')) browser = 'Edge';
  else if (s.includes('opr/') || s.includes('opera')) browser = 'Opera';
  else if (s.includes('chrome/') && !s.includes('edg/')) browser = 'Chrome';
  else if (s.includes('safari/') && !s.includes('chrome/')) browser = 'Safari';
  else if (s.includes('firefox/')) browser = 'Firefox';

  return { device, os, browser };
};

const getClientIp = (req) => {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim().replace(/^::ffff:/, '');
  }
  const realIp = req.headers['x-real-ip'] || req.socket?.remoteAddress || req.ip || '';
  return String(realIp).replace(/^::ffff:/, '').trim();
};

const isPrivateOrLocalIp = (ip = '') => {
  if (!ip || ip === '127.0.0.1' || ip === '::1' || ip === 'localhost') return true;
  if (ip.startsWith('10.') || ip.startsWith('192.168.') || ip.startsWith('172.16.')) return true;
  return false;
};

const lookupGeoByIp = async (ip, reqHeaders) => {
  // 1. Prefer trusted CDN / hosting edge headers (Cloudflare / Vercel)
  const cfCountry = reqHeaders['cf-ipcountry'];
  const vercelCountry = reqHeaders['x-vercel-ip-country'];
  const vercelRegion = reqHeaders['x-vercel-ip-country-region'];
  const vercelCity = reqHeaders['x-vercel-ip-city'];

  if (vercelCountry || cfCountry) {
    return {
      country: vercelCountry || cfCountry,
      countryCode: (vercelCountry || cfCountry || '').toUpperCase().slice(0, 2),
      region: vercelRegion ? decodeURIComponent(String(vercelRegion)) : 'Unknown',
      city: vercelCity ? decodeURIComponent(String(vercelCity)) : 'Unknown',
      isp: '',
    };
  }

  if (isPrivateOrLocalIp(ip)) return null;

  // 2. Cached lookup
  if (geoCache.has(ip)) return geoCache.get(ip);

  // 3. Lightweight external lookup (ipwho.is, 2.5s timeout)
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`, {
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      if (data && data.success !== false && data.country) {
        const result = {
          country: data.country || 'Unknown',
          countryCode: (data.country_code || '').toUpperCase(),
          region: data.region || 'Unknown',
          city: data.city || 'Unknown',
          isp: data.connection?.isp || data.connection?.org || '',
        };
        geoCache.set(ip, result);
        if (geoCache.size > 500) {
          const firstKey = geoCache.keys().next().value;
          geoCache.delete(firstKey);
        }
        return result;
      }
    }
  } catch {
    // Silent fallback when offline / timeout
  }
  return null;
};

const cleanReferrer = (ref = '') => {
  if (!ref) return 'Direct';
  try {
    const host = new URL(ref).hostname.replace(/^www\./, '');
    if (!host || host === 'localhost' || host === '127.0.0.1') return 'Direct';
    return host;
  } catch {
    return 'Direct';
  }
};

// POST /api/analytics/track
router.post('/track', async (req, res) => {
  try {
    const {
      visitorId,
      path = '/',
      referrer = '',
      timezone = '',
      clientGeo = null,
    } = req.body || {};

    if (!visitorId || typeof visitorId !== 'string') {
      return res.status(400).json({ success: false, message: 'visitorId required' });
    }

    const safePath = String(path).slice(0, 180) || '/';
    if (safePath.startsWith('/admin')) {
      return res.json({ success: true, ignored: true });
    }

    const ip = getClientIp(req);
    const ua = String(req.headers['user-agent'] || '').slice(0, 400);
    const { device, os, browser } = parseUserAgent(ua);
    const isLocal = isPrivateOrLocalIp(ip);
    const safeRef = cleanReferrer(String(referrer || ''));

    // Determine geo: server headers / IP lookup first, then optional clientGeo (helpful on localhost)
    let geo = await lookupGeoByIp(ip, req.headers);
    if (!geo && clientGeo && typeof clientGeo === 'object' && clientGeo.country) {
      geo = {
        country: String(clientGeo.country).slice(0, 60),
        countryCode: String(clientGeo.countryCode || '').toUpperCase().slice(0, 2),
        region: String(clientGeo.region || 'Unknown').slice(0, 80),
        city: String(clientGeo.city || 'Unknown').slice(0, 80),
        isp: String(clientGeo.isp || '').slice(0, 120),
      };
    }

    const country = geo?.country || (isLocal ? 'Local Device' : 'Unknown');
    const countryCode = geo?.countryCode || '';
    const region = geo?.region || (isLocal ? 'Localhost' : 'Unknown');
    const city = geo?.city || (isLocal ? 'Dev Machine' : 'Unknown');
    const isp = geo?.isp || '';
    const now = new Date();

    if (isMongoConnected()) {
      const existing = await Visitor.findOne({ visitorId });
      if (existing) {
        existing.lastSeenAt = now;
        existing.path = safePath;
        existing.pageViews = (existing.pageViews || 1) + 1;
        existing.pages = [...(existing.pages || []), safePath].slice(-25);
        existing.device = device;
        existing.os = os;
        existing.browser = browser;
        if (country !== 'Unknown' && country !== 'Local Device') {
          existing.country = country;
          existing.countryCode = countryCode;
          existing.region = region;
          existing.city = city;
          if (isp) existing.isp = isp;
        }
        await existing.save();
      } else {
        await Visitor.create({
          visitorId,
          ip: isLocal ? 'localhost' : ip,
          country,
          countryCode,
          region,
          city,
          timezone: String(timezone || '').slice(0, 60),
          isp,
          device,
          os,
          browser,
          referrer: safeRef,
          path: safePath,
          pages: [safePath],
          pageViews: 1,
          userAgent: ua,
          isLocal,
          firstSeenAt: now,
          lastSeenAt: now,
        });
      }
    } else {
      const list = readDiskData('visitors') || [];
      const idx = list.findIndex((v) => v.visitorId === visitorId);
      if (idx >= 0) {
        const cur = list[idx];
        cur.lastSeenAt = now.toISOString();
        cur.path = safePath;
        cur.pageViews = (cur.pageViews || 1) + 1;
        cur.pages = [...(cur.pages || []), safePath].slice(-25);
        cur.device = device;
        cur.os = os;
        cur.browser = browser;
        if (country !== 'Unknown' && country !== 'Local Device') {
          cur.country = country;
          cur.countryCode = countryCode;
          cur.region = region;
          cur.city = city;
          if (isp) cur.isp = isp;
        }
        list[idx] = cur;
      } else {
        list.unshift({
          _id: `vis_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          visitorId,
          ip: isLocal ? 'localhost' : ip,
          country,
          countryCode,
          region,
          city,
          timezone: String(timezone || '').slice(0, 60),
          isp,
          device,
          os,
          browser,
          referrer: safeRef,
          path: safePath,
          pages: [safePath],
          pageViews: 1,
          userAgent: ua,
          isLocal,
          firstSeenAt: now.toISOString(),
          lastSeenAt: now.toISOString(),
        });
      }
      writeDiskData('visitors', list.slice(0, MAX_DISK_VISITORS));
    }

    res.json({ success: true, country, region, city });
  } catch (err) {
    console.warn('Analytics track warning:', err.message);
    res.json({ success: false });
  }
});

// Helper to aggregate visitor stats (used by admin route)
const buildAnalyticsReport = (visitors = []) => {
  const now = Date.now();
  const fiveMinAgo = now - 5 * 60 * 1000;
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  let totalPageViews = 0;
  let todayVisitors = 0;
  let liveNow = 0;

  const countryMap = new Map();
  const stateMap = new Map();
  const cityMap = new Map();
  const deviceMap = new Map();
  const browserMap = new Map();
  const osMap = new Map();
  const refMap = new Map();
  const pageMap = new Map();

  // Prepare last 7 days map
  const dayMap = new Map();
  const dayLabels = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    const label = d.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
    dayMap.set(key, { date: key, label, visitors: 0, views: 0 });
    dayLabels.push(key);
  }

  for (const v of visitors) {
    const views = Number(v.pageViews) || 1;
    totalPageViews += views;

    const lastSeen = new Date(v.lastSeenAt || v.updatedAt || v.createdAt || now).getTime();
    if (lastSeen >= fiveMinAgo) liveNow += 1;
    if (lastSeen >= startOfToday.getTime()) todayVisitors += 1;

    const dayKey = new Date(lastSeen).toISOString().split('T')[0];
    if (dayMap.has(dayKey)) {
      const entry = dayMap.get(dayKey);
      entry.visitors += 1;
      entry.views += views;
    }

    const country = v.country || 'Unknown';
    const cc = (v.countryCode || '').toUpperCase();
    const curCountry = countryMap.get(country) || { country, countryCode: cc, visitors: 0, pageViews: 0 };
    curCountry.visitors += 1;
    curCountry.pageViews += views;
    if (!curCountry.countryCode && cc) curCountry.countryCode = cc;
    countryMap.set(country, curCountry);

    const state = v.region || 'Unknown';
    const stateKey = `${state}__${country}`;
    const curState = stateMap.get(stateKey) || { state, country, countryCode: cc, visitors: 0, pageViews: 0 };
    curState.visitors += 1;
    curState.pageViews += views;
    stateMap.set(stateKey, curState);

    const city = v.city || 'Unknown';
    const cityKey = `${city}__${state}__${country}`;
    const curCity = cityMap.get(cityKey) || { city, state, country, visitors: 0 };
    curCity.visitors += 1;
    cityMap.set(cityKey, curCity);

    const device = v.device || 'Desktop';
    deviceMap.set(device, (deviceMap.get(device) || 0) + 1);

    const browser = v.browser || 'Other';
    browserMap.set(browser, (browserMap.get(browser) || 0) + 1);

    const os = v.os || 'Other';
    osMap.set(os, (osMap.get(os) || 0) + 1);

    const ref = v.referrer || 'Direct';
    refMap.set(ref, (refMap.get(ref) || 0) + 1);

    const pages = Array.isArray(v.pages) && v.pages.length ? v.pages : [v.path || '/'];
    for (const p of pages) {
      pageMap.set(p, (pageMap.get(p) || 0) + 1);
    }
  }

  const totalVisitors = visitors.length;
  const byCountry = [...countryMap.values()]
    .sort((a, b) => b.visitors - a.visitors)
    .map((c) => ({
      ...c,
      share: totalVisitors ? Math.round((c.visitors / totalVisitors) * 100) : 0,
    }));

  const byState = [...stateMap.values()].sort((a, b) => b.visitors - a.visitors);
  const byCity = [...cityMap.values()].sort((a, b) => b.visitors - a.visitors).slice(0, 12);

  const mapToList = (m) =>
    [...m.entries()]
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

  const topPages = [...pageMap.entries()]
    .map(([path, views]) => ({ path, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 10);

  const recent = [...visitors]
    .sort((a, b) => new Date(b.lastSeenAt || b.createdAt).getTime() - new Date(a.lastSeenAt || a.createdAt).getTime())
    .slice(0, 60)
    .map((v) => ({
      id: v._id || v.visitorId,
      country: v.country || 'Unknown',
      countryCode: v.countryCode || '',
      region: v.region || 'Unknown',
      city: v.city || 'Unknown',
      device: v.device || 'Desktop',
      os: v.os || 'Other',
      browser: v.browser || 'Other',
      referrer: v.referrer || 'Direct',
      path: v.path || '/',
      pageViews: v.pageViews || 1,
      ip: v.ip || '',
      timezone: v.timezone || '',
      lastSeenAt: v.lastSeenAt || v.createdAt,
      firstSeenAt: v.firstSeenAt || v.createdAt,
    }));

  return {
    summary: {
      totalVisitors,
      totalPageViews,
      todayVisitors,
      liveNow,
      countriesCount: byCountry.filter((c) => c.country !== 'Unknown').length,
      statesCount: byState.filter((s) => s.state !== 'Unknown').length,
      topCountry: byCountry[0]?.country || '—',
      topState: byState[0]?.state || '—',
    },
    byCountry,
    byState,
    byCity,
    byDevice: mapToList(deviceMap),
    byBrowser: mapToList(browserMap),
    byOs: mapToList(osMap),
    byReferrer: mapToList(refMap).slice(0, 8),
    topPages,
    dailyTrend: dayLabels.map((k) => dayMap.get(k)),
    recent,
  };
};

module.exports = { router, buildAnalyticsReport };
