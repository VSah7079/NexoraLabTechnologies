import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  getCookie,
  setCookie,
  getCookieConsent,
  captureUtmCookies,
  CONSENT_EVENT,
  VISITOR_COOKIE,
} from "@/utils/cookies";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";
const GEO_CACHE_KEY = "nexoralab_geo_session";

const getOrCreateVisitorId = (): string => {
  const fromCookie = getCookie(VISITOR_COOKIE);
  if (fromCookie) return fromCookie;

  const id = `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  setCookie(VISITOR_COOKIE, id, 180);
  return id;
};

const getLocalhostClientGeo = async () => {
  const isLocal =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";
  if (!isLocal) return null;

  try {
    const cached = sessionStorage.getItem(GEO_CACHE_KEY);
    if (cached) return JSON.parse(cached);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const res = await fetch("https://ipwho.is/", { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const d = await res.json();
    if (!d || d.success === false || !d.country) return null;

    const geo = {
      country: d.country,
      countryCode: d.country_code || "",
      region: d.region || "Unknown",
      city: d.city || "Unknown",
      isp: d.connection?.isp || d.connection?.org || "",
    };
    sessionStorage.setItem(GEO_CACHE_KEY, JSON.stringify(geo));
    return geo;
  } catch {
    return null;
  }
};

/**
 * Cookie-consent aware visitor & geo tracker for public pages.
 * Tracks only when user has accepted analytics cookies (or before choice is rejected).
 */
const VisitorTracker: React.FC = () => {
  const { pathname } = useLocation();
  const [consentTick, setConsentTick] = useState(0);

  useEffect(() => {
    const onConsent = () => setConsentTick((t) => t + 1);
    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(CONSENT_EVENT, onConsent);
  }, []);

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;

    const consent = getCookieConsent();
    if (consent && !consent.analytics) return;

    if (consent?.marketing) {
      captureUtmCookies();
    }

    let cancelled = false;
    const send = async () => {
      const visitorId = getOrCreateVisitorId();
      const clientGeo = await getLocalhostClientGeo();
      if (cancelled) return;

      const utmSource = consent?.marketing ? getCookie("nx_utm_source") : null;
      const referrer = utmSource
        ? `https://${utmSource}`
        : document.referrer || "";

      const timezone = (() => {
        try {
          return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
        } catch {
          return "";
        }
      })();

      fetch(`${API_BASE_URL}/analytics/track`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          visitorId,
          path: pathname,
          referrer,
          timezone,
          clientGeo,
        }),
        keepalive: true,
      }).catch(() => {
        // Silent failure if backend is offline
      });
    };

    const id = setTimeout(send, 350);
    return () => {
      cancelled = true;
      clearTimeout(id);
    };
  }, [pathname, consentTick]);

  return null;
};

export default VisitorTracker;
