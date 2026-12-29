import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  HiSquares2X2,
  HiChatBubbleLeftRight,
  HiEnvelope,
  HiCalendarDays,
  HiDocumentArrowDown,
  HiBriefcase,
  HiCommandLine,
  HiDevicePhoneMobile,
  HiPaintBrush,
  HiDocumentText,
  HiChatBubbleBottomCenterText,
  HiQuestionMarkCircle,
  HiRectangleGroup,
  HiCog6Tooth,
  HiArrowRightOnRectangle,
  HiBars3,
  HiXMark,
  HiShieldCheck,
  HiGlobeAlt,
  HiArrowTopRightOnSquare,
  HiSparkles,
  HiBookOpen,
  HiAcademicCap,
} from "react-icons/hi2";
import { adminService, isAdminAuthenticated } from "@/services/admin.service";
import SEO from "@/components/common/SEO";
import Logo from "@/layouts/Navbar/Logo";

interface AdminLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  badge?: string;
  actionButton?: React.ReactNode;
  nativeLight?: boolean;
}

interface NavItem {
  label?: string;
  path?: string;
  icon?: React.ElementType;
  badge?: string;
  header?: string;
}

const navItems: NavItem[] = [
  { label: "Dashboard Overview", path: "/admin", icon: HiSquares2X2 },
  { label: "Visitors & Geo", path: "/admin/visitors", icon: HiGlobeAlt, badge: "Live" },
  { label: "Internships & Certs", path: "/admin/internships", icon: HiAcademicCap, badge: "Docs" },

  { header: "INBOUND LEADS" },
  { label: "All Submissions", path: "/admin/submissions", icon: HiChatBubbleLeftRight, badge: "Hub" },
  { label: "Quote Requests", path: "/admin/submissions?type=quote", icon: HiSparkles },
  { label: "Contact Inquiries", path: "/admin/submissions?type=contact", icon: HiEnvelope },
  { label: "Meeting Bookings", path: "/admin/submissions?type=meeting", icon: HiCalendarDays },
  { label: "Brochure Leads", path: "/admin/submissions?type=brochure", icon: HiDocumentArrowDown },
  { label: "Internship Leads", path: "/admin/internships", icon: HiAcademicCap },

  { header: "WEBSITE CMS" },
  { label: "Hero & Banners", path: "/admin/sections", icon: HiRectangleGroup },
  { label: "Services & Ads", path: "/admin/services", icon: HiCommandLine },
  { label: "Products", path: "/admin/products", icon: HiDevicePhoneMobile },
  { label: "Resources", path: "/admin/resources", icon: HiBookOpen },
  { label: "Portfolio", path: "/admin/portfolio", icon: HiPaintBrush },
  { label: "Careers", path: "/admin/careers", icon: HiBriefcase },
  { label: "Insights", path: "/admin/insights", icon: HiDocumentText },
  { label: "Testimonials", path: "/admin/testimonials", icon: HiChatBubbleBottomCenterText },
  { label: "FAQs", path: "/admin/faqs", icon: HiQuestionMarkCircle },

  { header: "CONFIGURATION" },
  { label: "SEO & Meta Studio", path: "/admin/seo", icon: HiGlobeAlt, badge: "SEO" },
  { label: "Site & Security", path: "/admin/settings", icon: HiCog6Tooth },
];

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

const AdminLayout: React.FC<AdminLayoutProps> = ({
  children,
  title,
  subtitle,
  badge,
  actionButton,
  nativeLight = false,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [apiStatus, setApiStatus] = useState<"checking" | "online" | "offline">("checking");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdminAuthenticated()) {
      navigate("/admin/login", { replace: true });
    }
  }, [location.pathname, navigate]);

  useEffect(() => {
    let mounted = true;
    fetch(`${API_BASE_URL}/health`)
      .then((res) => {
        if (mounted) setApiStatus(res.ok ? "online" : "offline");
      })
      .catch(() => {
        if (mounted) setApiStatus("offline");
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname, location.search]);

  const handleLogout = () => {
    adminService.logout();
    setSidebarOpen(false);
    navigate("/admin/login", { replace: true });
  };

  const isNavActive = (itemPath?: string) => {
    if (!itemPath) return false;
    if (itemPath === "/admin") return location.pathname === "/admin";
    if (itemPath.includes("?")) {
      const [base, query] = itemPath.split("?");
      return location.pathname === base && location.search === `?${query}`;
    }
    return location.pathname === itemPath && location.search === "";
  };

  return (
    <div className="min-h-screen bg-[#F6F8FC] text-[#0A0F1F] flex flex-col">
      <SEO
        title={`${title} | NexoraLab Admin`}
        description="Administrative control console for NexoraLab Technologies."
        robots="noindex, nofollow"
      />

      {/* Brand Ribbon Top Hairline */}
      <div
        className="fixed top-0 left-0 right-0 z-[60] h-[2.5px]"
        style={{
          background:
            "linear-gradient(90deg, #00B8FF 0%, #0052FF 48%, #5B2EFF 100%)",
        }}
      />

      {/* Top Header */}
      <header className="sticky top-[2.5px] z-50 h-16 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between shadow-[0_1px_2px_rgba(10,15,31,0.03)]">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg bg-[#F6F8FC] border border-[#E2E8F0] text-[#0A0F1F] hover:bg-[#EEF2F6] transition cursor-pointer"
            aria-label="Toggle Sidebar"
          >
            {sidebarOpen ? <HiXMark size={20} /> : <HiBars3 size={20} />}
          </button>

          <div className="flex items-center gap-3">
            <Logo variant="light" size="sm" onClick={() => navigate("/admin")} />
            <span className="hidden sm:inline-flex rounded-md bg-[#EEF4FF] border border-[#D8E4FA] px-2 py-0.5 text-[9.5px] font-mono font-bold uppercase tracking-[0.1em] text-[#0052FF]">
              Admin
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Real Health Indicator */}
          <div
            className={`hidden md:flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-mono font-semibold ${
              apiStatus === "online"
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : apiStatus === "offline"
                ? "border-amber-200 bg-amber-50 text-amber-700"
                : "border-[#E2E8F0] bg-[#F6F8FC] text-[#64748B]"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                apiStatus === "online"
                  ? "bg-emerald-500"
                  : apiStatus === "offline"
                  ? "bg-amber-500"
                  : "bg-[#94A3B8]"
              }`}
            />
            <span>
              {apiStatus === "online"
                ? "API Connected"
                : apiStatus === "offline"
                ? "API Unreachable"
                : "Checking API..."}
            </span>
          </div>

          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-semibold text-[#334155] hover:text-[#0052FF] bg-[#F6F8FC] hover:bg-[#EEF4FF] border border-[#E2E8F0] hover:border-[#D8E4FA] px-3 py-1.5 rounded-xl transition"
          >
            <HiGlobeAlt className="text-[#0052FF] text-sm" />
            <span className="hidden sm:inline">Live Site</span>
            <HiArrowTopRightOnSquare className="text-[11px] opacity-70" />
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 px-3 py-1.5 text-xs font-semibold text-red-700 transition cursor-pointer"
          >
            <HiArrowRightOnRectangle size={15} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex relative">
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-[#0A0F1F]/40 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed lg:sticky top-[66.5px] z-40 h-[calc(100vh-66.5px)] w-64 shrink-0 border-r border-[#E2E8F0] bg-white p-3.5 flex flex-col justify-between overflow-y-auto transition-transform duration-250 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          <div className="space-y-0.5">
            {navItems.map((item, idx) => {
              if (item.header) {
                return (
                  <div
                    key={idx}
                    className="pt-5 pb-1.5 px-3 text-[10px] font-mono font-semibold uppercase tracking-[0.14em] text-[#94A3B8]"
                  >
                    {item.header}
                  </div>
                );
              }

              const Icon = item.icon!;
              const active = isNavActive(item.path);

              return (
                <Link
                  key={idx}
                  to={item.path!}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-[12.5px] font-medium transition-colors ${
                    active
                      ? "bg-[#0052FF] text-white font-semibold shadow-[0_6px_16px_-6px_rgba(0,82,255,0.5)]"
                      : "text-[#475569] hover:text-[#0A0F1F] hover:bg-[#F1F5F9]"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`text-base shrink-0 ${
                        active ? "text-white" : "text-[#64748B]"
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[9px] font-mono font-bold shrink-0 ${
                        active
                          ? "bg-white/25 text-white"
                          : "bg-[#EEF4FF] text-[#0052FF]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="pt-4 mt-6 border-t border-[#EEF2F6] space-y-2.5">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F6F8FC] p-3 text-[11px] text-[#64748B]">
              <div className="flex items-center gap-2 text-[#0A0F1F] font-semibold">
                <HiShieldCheck className="text-[#0052FF]" />
                <span>NexoraLab Admin</span>
              </div>
              <p className="mt-1 text-[10.5px] leading-relaxed">
                MongoDB with resilient JSON disk fallback.
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white hover:bg-red-50 hover:border-red-200 hover:text-red-700 py-2 text-xs font-semibold text-[#334155] transition cursor-pointer"
            >
              <HiArrowRightOnRectangle size={15} />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 p-5 sm:p-7 lg:p-9 pb-24 lg:pb-12">
          <div className="mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-bold text-[#0A0F1F] tracking-[-0.03em] font-['Space_Grotesk']">
                  {title}
                </h1>
                {badge && (
                  <span className="rounded-full border border-[#D8E4FA] bg-[#EEF4FF] px-3 py-0.5 text-[11px] font-mono font-semibold text-[#0052FF]">
                    {badge}
                  </span>
                )}
              </div>
              {subtitle && (
                <p className="text-xs sm:text-sm text-[#475569]">{subtitle}</p>
              )}
            </div>
            {actionButton && <div className="shrink-0">{actionButton}</div>}
          </div>

          <div className={nativeLight ? "space-y-6" : "nx-admin-light space-y-6"}>
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Dock */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[#E2E8F0] bg-white/95 backdrop-blur-xl px-2 py-1.5 flex items-center justify-around shadow-lg">
        <Link
          to="/admin"
          className={`flex flex-col items-center gap-1 p-2 rounded-lg text-[10px] font-semibold ${
            location.pathname === "/admin" ? "text-[#0052FF]" : "text-[#64748B]"
          }`}
        >
          <HiSquares2X2 size={19} />
          <span>Overview</span>
        </Link>
        <Link
          to="/admin/submissions"
          className={`flex flex-col items-center gap-1 p-2 rounded-lg text-[10px] font-semibold ${
            location.pathname.startsWith("/admin/submissions") ? "text-[#0052FF]" : "text-[#64748B]"
          }`}
        >
          <HiChatBubbleLeftRight size={19} />
          <span>Leads</span>
        </Link>
        <Link
          to="/admin/services"
          className={`flex flex-col items-center gap-1 p-2 rounded-lg text-[10px] font-semibold ${
            location.pathname.startsWith("/admin/services") ||
            location.pathname.startsWith("/admin/products") ||
            location.pathname.startsWith("/admin/portfolio")
              ? "text-[#0052FF]"
              : "text-[#64748B]"
          }`}
        >
          <HiCommandLine size={19} />
          <span>CMS</span>
        </Link>
        <Link
          to="/admin/settings"
          className={`flex flex-col items-center gap-1 p-2 rounded-lg text-[10px] font-semibold ${
            location.pathname === "/admin/settings" ? "text-[#0052FF]" : "text-[#64748B]"
          }`}
        >
          <HiCog6Tooth size={19} />
          <span>Settings</span>
        </Link>
      </nav>
    </div>
  );
};

export default AdminLayout;
