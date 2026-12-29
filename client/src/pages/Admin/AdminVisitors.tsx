import React, { useEffect, useMemo, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  HiGlobeAlt,
  HiMapPin,
  HiEye,
  HiUsers,
  HiArrowPath,
  HiTrash,
  HiDevicePhoneMobile,
  HiComputerDesktop,
  HiMagnifyingGlass,
  HiSignal,
  HiExclamationTriangle,
} from "react-icons/hi2";
import AdminLayout from "./AdminLayout";
import { adminService } from "@/services/admin.service";

interface AnalyticsData {
  summary: {
    totalVisitors: number;
    totalPageViews: number;
    todayVisitors: number;
    liveNow: number;
    countriesCount: number;
    statesCount: number;
    topCountry: string;
    topState: string;
  };
  byCountry: { country: string; countryCode: string; visitors: number; pageViews: number; share: number }[];
  byState: { state: string; country: string; countryCode: string; visitors: number; pageViews: number }[];
  byCity: { city: string; state: string; country: string; visitors: number }[];
  byDevice: { name: string; value: number }[];
  byBrowser: { name: string; value: number }[];
  byOs: { name: string; value: number }[];
  byReferrer: { name: string; value: number }[];
  topPages: { path: string; views: number }[];
  dailyTrend: { date: string; label: string; visitors: number; views: number }[];
  recent: {
    id: string;
    country: string;
    countryCode: string;
    region: string;
    city: string;
    device: string;
    os: string;
    browser: string;
    referrer: string;
    path: string;
    pageViews: number;
    ip: string;
    timezone: string;
    lastSeenAt: string;
  }[];
}

const CHART_COLORS = ["#0052FF", "#00B8FF", "#5B2EFF", "#10B981", "#F59E0B"];

const countryFlag = (code?: string) => {
  if (!code || code.length !== 2) return "🌐";
  const upper = code.toUpperCase();
  return String.fromCodePoint(
    ...[...upper].map((ch) => 127397 + ch.charCodeAt(0))
  );
};

const formatRelative = (iso: string) => {
  const diff = Math.max(0, Date.now() - new Date(iso).getTime());
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
};

const AdminVisitors: React.FC = () => {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<string>("All");
  const [search, setSearch] = useState("");

  const loadAnalytics = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await adminService.getVisitorAnalytics();
      if (res.success) setData(res);
    } catch {
      setError("Could not reach backend analytics API on port 8000.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
    const timer = setInterval(loadAnalytics, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleClear = async () => {
    if (!window.confirm("Clear all recorded visitor analytics logs?")) return;
    try {
      await adminService.clearVisitorAnalytics();
      loadAnalytics();
    } catch {
      setError("Failed to clear logs.");
    }
  };

  const filteredStates = useMemo(() => {
    if (!data) return [];
    return selectedCountry === "All"
      ? data.byState
      : data.byState.filter((s) => s.country === selectedCountry);
  }, [data, selectedCountry]);

  const filteredRecent = useMemo(() => {
    if (!data) return [];
    const q = search.trim().toLowerCase();
    return data.recent.filter((r) => {
      if (selectedCountry !== "All" && r.country !== selectedCountry) return false;
      if (!q) return true;
      return (
        r.country.toLowerCase().includes(q) ||
        r.region.toLowerCase().includes(q) ||
        r.city.toLowerCase().includes(q) ||
        r.path.toLowerCase().includes(q) ||
        r.browser.toLowerCase().includes(q) ||
        r.device.toLowerCase().includes(q)
      );
    });
  }, [data, selectedCountry, search]);

  const s = data?.summary;

  return (
    <AdminLayout
      nativeLight
      title="Visitors & Geo Analytics"
      subtitle="Live visitor tracking detected by country, state, city, device, browser, and page."
      badge={s?.liveNow ? `${s.liveNow} Live Now` : "Auto-Refresh 30s"}
      actionButton={
        <div className="flex items-center gap-2">
          <button
            onClick={loadAnalytics}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white hover:border-[#0052FF] hover:text-[#0052FF] px-3.5 py-2 text-xs font-semibold text-[#0A0F1F] shadow-sm transition cursor-pointer"
          >
            <HiArrowPath className={`text-[#0052FF] ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
          <button
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 px-3 py-2 text-xs font-semibold text-red-700 transition cursor-pointer"
          >
            <HiTrash />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      }
    >
      {error && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800 flex items-center gap-2.5">
          <HiExclamationTriangle className="text-base shrink-0 text-amber-600" />
          <span>{error}</span>
        </div>
      )}

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="nx-card p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
            <span>Unique Visitors</span>
            <HiUsers className="text-[#0052FF] text-lg" />
          </div>
          <div className="mt-2.5 text-3xl font-bold text-[#0A0F1F] font-['Space_Grotesk'] tabular-nums">
            {loading && !data ? "—" : s?.totalVisitors ?? 0}
          </div>
          <p className="mt-1 text-[11px] text-[#64748B]">Today: {s?.todayVisitors ?? 0}</p>
        </div>

        <div className="rounded-2xl border border-[#0052FF]/25 bg-[#0052FF] p-5 text-white shadow-[0_14px_30px_-14px_rgba(0,82,255,0.5)]">
          <div className="flex items-center justify-between text-xs font-semibold text-white/85">
            <span>Live Now (5m)</span>
            <HiSignal className="text-white text-lg" />
          </div>
          <div className="mt-2.5 text-3xl font-bold text-white font-['Space_Grotesk'] tabular-nums">
            {loading && !data ? "—" : s?.liveNow ?? 0}
          </div>
          <p className="mt-1 text-[11px] text-white/85">Active on website</p>
        </div>

        <div className="nx-card p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
            <span>Page Views</span>
            <HiEye className="text-[#00A8FF] text-lg" />
          </div>
          <div className="mt-2.5 text-3xl font-bold text-[#0A0F1F] font-['Space_Grotesk'] tabular-nums">
            {loading && !data ? "—" : s?.totalPageViews ?? 0}
          </div>
          <p className="mt-1 text-[11px] text-[#64748B]">Total route hits</p>
        </div>

        <div className="nx-card p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
            <span>Countries</span>
            <HiGlobeAlt className="text-[#5B2EFF] text-lg" />
          </div>
          <div className="mt-2.5 text-3xl font-bold text-[#0A0F1F] font-['Space_Grotesk'] tabular-nums">
            {loading && !data ? "—" : s?.countriesCount ?? 0}
          </div>
          <p className="mt-1 text-[11px] text-[#64748B] truncate">Top: {s?.topCountry || "—"}</p>
        </div>

        <div className="nx-card p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
            <span>States / Regions</span>
            <HiMapPin className="text-emerald-600 text-lg" />
          </div>
          <div className="mt-2.5 text-3xl font-bold text-[#0A0F1F] font-['Space_Grotesk'] tabular-nums">
            {loading && !data ? "—" : s?.statesCount ?? 0}
          </div>
          <p className="mt-1 text-[11px] text-[#64748B] truncate">Top: {s?.topState || "—"}</p>
        </div>
      </div>

      {/* Trend Chart + Device Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 nx-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                7-Day Traffic Trend
              </h2>
              <p className="text-xs text-[#64748B]">Visitors vs total page views</p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.dailyTrend || []}>
                <defs>
                  <linearGradient id="nxViewsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0052FF" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#0052FF" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="nxVisGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00B8FF" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#00B8FF" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#64748B" }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#64748B" }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #E2E8F0",
                    boxShadow: "0 10px 24px -10px rgba(10,15,31,0.15)",
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="views"
                  name="Page Views"
                  stroke="#0052FF"
                  strokeWidth={2}
                  fill="url(#nxViewsGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="visitors"
                  name="Visitors"
                  stroke="#00B8FF"
                  strokeWidth={2}
                  fill="url(#nxVisGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="nx-card p-6 flex flex-col">
          <h2 className="text-sm font-bold text-[#0A0F1F] font-['Space_Grotesk']">
            Device Breakdown
          </h2>
          <p className="text-xs text-[#64748B] mb-2">Desktop, Mobile &amp; Tablet share</p>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data?.byDevice?.length ? data.byDevice : [{ name: "No data", value: 1 }]}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={74}
                  paddingAngle={3}
                >
                  {(data?.byDevice?.length ? data.byDevice : [{ name: "No data", value: 1 }]).map(
                    (_, i) => (
                      <Cell key={i} fill={data?.byDevice?.length ? CHART_COLORS[i % CHART_COLORS.length] : "#E2E8F0"} />
                    )
                  )}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-auto space-y-1.5 text-xs">
            {(data?.byDevice || []).map((d, i) => (
              <div key={d.name} className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-[#334155] font-medium">
                  <span
                    className="h-2.5 w-2.5 rounded-sm"
                    style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }}
                  />
                  {d.name}
                </span>
                <span className="font-mono font-semibold text-[#0A0F1F]">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Country-Wise + State-Wise Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Country Table */}
        <div className="nx-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                Country-Wise Visitors
              </h2>
              <p className="text-xs text-[#64748B]">Click a country to filter states &amp; logs</p>
            </div>
            {selectedCountry !== "All" && (
              <button
                onClick={() => setSelectedCountry("All")}
                className="text-xs font-semibold text-[#0052FF] hover:underline cursor-pointer"
              >
                Show all
              </button>
            )}
          </div>

          {(data?.byCountry || []).length === 0 ? (
            <p className="py-8 text-center text-xs text-[#64748B]">
              Visit your public website to start recording country-wise stats.
            </p>
          ) : (
            <div className="space-y-2.5">
              {data!.byCountry.map((c) => {
                const active = selectedCountry === c.country;
                return (
                  <button
                    key={c.country}
                    onClick={() => setSelectedCountry(active ? "All" : c.country)}
                    className={`w-full text-left rounded-xl border p-3 transition cursor-pointer ${
                      active
                        ? "border-[#0052FF] bg-[#EEF4FF]"
                        : "border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1] hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-semibold text-[#0A0F1F] inline-flex items-center gap-2">
                        <span className="text-base leading-none">{countryFlag(c.countryCode)}</span>
                        <span>{c.country}</span>
                      </span>
                      <span className="font-mono text-[#334155]">
                        <strong>{c.visitors}</strong> visitors • {c.pageViews} views ({c.share}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#E2E8F0] overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.max(4, c.share)}%`,
                          background: "linear-gradient(90deg, #00B8FF, #0052FF)",
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* State / Region Table */}
        <div className="nx-card p-6 space-y-4">
          <div>
            <h2 className="text-sm font-bold text-[#0A0F1F] font-['Space_Grotesk']">
              State / Region-Wise Visitors
            </h2>
            <p className="text-xs text-[#64748B]">
              {selectedCountry === "All"
                ? "All detected states & provinces"
                : `Filtered by ${selectedCountry}`}
            </p>
          </div>

          {filteredStates.length === 0 ? (
            <p className="py-8 text-center text-xs text-[#64748B]">No state data recorded yet.</p>
          ) : (
            <>
            <div className="sm:hidden space-y-2">
              {filteredStates.map((st) => (
                <div
                  key={`ms-${st.state}-${st.country}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-[#0A0F1F] truncate">{st.state}</div>
                    <div className="text-[11px] text-[#64748B] truncate">
                      {countryFlag(st.countryCode)} {st.country}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono font-bold text-[#0052FF]">{st.visitors} vis</div>
                    <div className="font-mono text-[10.5px] text-[#64748B]">{st.pageViews} views</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E2E8F0] text-[10.5px] font-mono uppercase text-[#64748B]">
                    <th className="py-2 pr-3">State / Region</th>
                    <th className="py-2 pr-3">Country</th>
                    <th className="py-2 pr-3 text-right">Visitors</th>
                    <th className="py-2 text-right">Views</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF2F6]">
                  {filteredStates.map((st) => (
                    <tr key={`${st.state}-${st.country}`} className="hover:bg-[#F8FAFC]">
                      <td className="py-2.5 pr-3 font-semibold text-[#0A0F1F]">{st.state}</td>
                      <td className="py-2.5 pr-3 text-[#475569]">
                        {countryFlag(st.countryCode)} {st.country}
                      </td>
                      <td className="py-2.5 pr-3 text-right font-mono font-semibold text-[#0052FF]">
                        {st.visitors}
                      </td>
                      <td className="py-2.5 text-right font-mono text-[#475569]">{st.pageViews}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            </>
          )}
        </div>
      </div>

      {/* Cities, Top Pages, Browsers & Referrers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="nx-card p-5 space-y-3">
          <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.1em] text-[#0052FF]">
            Top Cities
          </h3>
          <div className="space-y-2 text-xs">
            {(data?.byCity || []).slice(0, 6).map((c) => (
              <div key={`${c.city}-${c.state}`} className="flex items-center justify-between gap-2">
                <span className="text-[#0A0F1F] font-medium truncate">
                  {c.city}
                  <span className="text-[#94A3B8]">, {c.state}</span>
                </span>
                <span className="font-mono font-semibold text-[#0052FF]">{c.visitors}</span>
              </div>
            ))}
            {!(data?.byCity || []).length && <p className="text-[#94A3B8]">No data yet</p>}
          </div>
        </div>

        <div className="nx-card p-5 space-y-3">
          <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.1em] text-[#0052FF]">
            Top Pages
          </h3>
          <div className="space-y-2 text-xs">
            {(data?.topPages || []).slice(0, 6).map((p) => (
              <div key={p.path} className="flex items-center justify-between gap-2">
                <span className="font-mono text-[#334155] truncate">{p.path}</span>
                <span className="font-mono font-semibold text-[#0052FF]">{p.views}</span>
              </div>
            ))}
            {!(data?.topPages || []).length && <p className="text-[#94A3B8]">No data yet</p>}
          </div>
        </div>

        <div className="nx-card p-5 space-y-3">
          <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.1em] text-[#5B2EFF]">
            Browsers &amp; OS
          </h3>
          <div className="space-y-2 text-xs">
            {(data?.byBrowser || []).slice(0, 4).map((b) => (
              <div key={b.name} className="flex items-center justify-between">
                <span className="text-[#0A0F1F] font-medium">{b.name}</span>
                <span className="font-mono font-semibold text-[#5B2EFF]">{b.value}</span>
              </div>
            ))}
            <div className="pt-2 border-t border-[#EEF2F6] space-y-1.5">
              {(data?.byOs || []).slice(0, 3).map((o) => (
                <div key={o.name} className="flex items-center justify-between text-[#475569]">
                  <span>{o.name}</span>
                  <span className="font-mono">{o.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="nx-card p-5 space-y-3">
          <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.1em] text-emerald-700">
            Traffic Sources
          </h3>
          <div className="space-y-2 text-xs">
            {(data?.byReferrer || []).slice(0, 6).map((r) => (
              <div key={r.name} className="flex items-center justify-between gap-2">
                <span className="text-[#0A0F1F] font-medium truncate">{r.name}</span>
                <span className="font-mono font-semibold text-emerald-700">{r.value}</span>
              </div>
            ))}
            {!(data?.byReferrer || []).length && <p className="text-[#94A3B8]">No data yet</p>}
          </div>
        </div>
      </div>

      {/* Live Recent Visitor Log */}
      <div className="nx-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-[#0A0F1F] font-['Space_Grotesk']">
              Recent Visitors Feed
            </h2>
            <p className="text-xs text-[#64748B]">
              Latest {filteredRecent.length} detected visitor sessions
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <HiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search country, state, city, page..."
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] pl-9 pr-3 py-2 text-xs text-[#0A0F1F] placeholder-[#94A3B8] outline-none focus:border-[#0052FF] focus:bg-white"
            />
          </div>
        </div>

        {/* Mobile & Tablet Card View */}
        <div className="lg:hidden space-y-2.5">
          {filteredRecent.length === 0 ? (
            <p className="py-10 text-center text-xs text-[#64748B]">
              {loading ? "Loading visitor analytics..." : "No matching visitors yet. Open your website in a tab to test live tracking!"}
            </p>
          ) : (
            filteredRecent.map((v) => (
              <div
                key={`mv-${v.id}`}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 space-y-2 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-semibold text-[#0A0F1F] flex items-center gap-1.5">
                      <span className="text-base leading-none">{countryFlag(v.countryCode)}</span>
                      <span className="truncate">{v.country}</span>
                    </div>
                    <div className="text-[11px] text-[#64748B] pl-5 truncate">
                      {v.region} • {v.city}
                    </div>
                  </div>
                  <span className="shrink-0 text-[10.5px] text-[#64748B]">
                    {formatRelative(v.lastSeenAt)}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-[#E2E8F0]">
                  <span className="font-mono text-[11px] font-semibold text-[#0052FF] truncate max-w-[180px]">
                    {v.path}
                  </span>
                  <div className="flex items-center gap-2 text-[11px] text-[#475569]">
                    <span>{v.device} • {v.browser}</span>
                    <span className="font-mono font-bold text-[#0A0F1F]">{v.pageViews}v</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E2E8F0] text-[10.5px] font-mono uppercase text-[#64748B]">
                <th className="py-2.5 pr-4">Location (Country / State / City)</th>
                <th className="py-2.5 pr-4">Device &amp; Browser</th>
                <th className="py-2.5 pr-4">Current Page</th>
                <th className="py-2.5 pr-4">Source</th>
                <th className="py-2.5 pr-4 text-right">Views</th>
                <th className="py-2.5 text-right">Last Seen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F6]">
              {filteredRecent.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-[#64748B]">
                    {loading ? "Loading visitor analytics..." : "No matching visitors yet. Open your website in a tab to test live tracking!"}
                  </td>
                </tr>
              ) : (
                filteredRecent.map((v) => (
                  <tr key={v.id} className="hover:bg-[#F8FAFC]">
                    <td className="py-3 pr-4">
                      <div className="font-semibold text-[#0A0F1F] flex items-center gap-2">
                        <span className="text-base leading-none">{countryFlag(v.countryCode)}</span>
                        <span>{v.country}</span>
                      </div>
                      <div className="text-[11px] text-[#64748B] pl-6">
                        {v.region} • {v.city}
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <div className="inline-flex items-center gap-1.5 text-[#0A0F1F] font-medium">
                        {v.device === "Mobile" ? (
                          <HiDevicePhoneMobile className="text-[#0052FF]" />
                        ) : (
                          <HiComputerDesktop className="text-[#5B2EFF]" />
                        )}
                        <span>{v.device}</span>
                      </div>
                      <div className="text-[11px] text-[#64748B]">
                        {v.browser} • {v.os}
                      </div>
                    </td>
                    <td className="py-3 pr-4 font-mono text-[#0052FF]">{v.path}</td>
                    <td className="py-3 pr-4 text-[#475569]">{v.referrer}</td>
                    <td className="py-3 pr-4 text-right font-mono font-semibold text-[#0A0F1F]">
                      {v.pageViews}
                    </td>
                    <td className="py-3 text-right text-[#64748B] whitespace-nowrap">
                      {formatRelative(v.lastSeenAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminVisitors;
