import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  HiChevronDown,
  HiArrowUpRight,
  HiCodeBracket,
  HiDevicePhoneMobile,
  HiCloud,
  HiCpuChip,
  HiPaintBrush,
  HiChartBar,
  HiShoppingBag,
  HiHeart,
  HiAcademicCap,
  HiTruck,
  HiBuildingOffice2,
  HiSparkles,
} from "react-icons/hi2";

export interface NavMenuType {
  title: string;
  hasMega: boolean;
  megaType?: "services" | "products" | "resources";
  path?: string;
}

export const navItems: NavMenuType[] = [
  { title: "Services", hasMega: true, megaType: "services", path: "/services" },
  { title: "Work", hasMega: false, path: "/portfolio" },
  { title: "Pricing", hasMega: false, path: "/pricing" },
  { title: "Products", hasMega: true, megaType: "products", path: "/products" },
  { title: "Internships", hasMega: false, path: "/internships" },
  { title: "About", hasMega: false, path: "/about" },
  { title: "Contact", hasMega: false, path: "/contact" },
];

export const productCategories = [
  {
    id: "on-demand",
    label: "On-Demand & Delivery",
    icon: HiTruck,
    desc: "Food, grocery, courier & hyperlocal dispatch suites",
    path: "/products#on-demand",
  },
  {
    id: "ecommerce-marketplace",
    label: "E-Commerce & Marketplaces",
    icon: HiShoppingBag,
    desc: "Multi-vendor retail, B2B wholesale & quick commerce",
    path: "/products#ecommerce-marketplace",
  },
  {
    id: "healthcare-wellness",
    label: "HealthTech & Telehealth",
    icon: HiHeart,
    desc: "HIPAA video clinics, EHR, pharmacy & diagnostics",
    path: "/products#healthcare-wellness",
  },
  {
    id: "education-entertainment",
    label: "EdTech & Streaming",
    icon: HiAcademicCap,
    desc: "LMS platforms, live cohorts & OTT media delivery",
    path: "/products#education-entertainment",
  },
  {
    id: "booking-services",
    label: "Booking & Operations",
    icon: HiBuildingOffice2,
    desc: "Clinic, hostel, salon, fleet & field-service booking",
    path: "/products#booking-services",
  },
  {
    id: "talent-ai",
    label: "AI Talent Suite",
    icon: HiSparkles,
    desc: "Free ATS scorer, resume analyzer & mock interviews",
    path: "/resume-analyzer",
  },
];

export const resourceCategories = [
  {
    id: "insights",
    label: "Engineering Insights",
    desc: "Architecture notes, scaling lessons & AI deep dives",
    path: "/insights",
  },
  {
    id: "resources",
    label: "Guides & Blueprints",
    desc: "Cloud IaC templates, checklists & scope estimators",
    path: "/resources",
  },
];

const serviceMenuItems = [
  {
    icon: HiCodeBracket,
    title: "Web & SaaS Engineering",
    desc: "Custom React, Next.js & Node.js platforms built for scale.",
    path: "/services#software",
  },
  {
    icon: HiDevicePhoneMobile,
    title: "Mobile App Development",
    desc: "Polished iOS & Android apps with Flutter and React Native.",
    path: "/services#mobile",
  },
  {
    icon: HiCpuChip,
    title: "AI & Automation Systems",
    desc: "Private RAG pipelines, agents & workflow intelligence.",
    path: "/services#ai",
  },
  {
    icon: HiCloud,
    title: "Cloud, DevOps & APIs",
    desc: "AWS/GCP architecture, CI/CD, Kubernetes & observability.",
    path: "/services#cloud",
  },
  {
    icon: HiPaintBrush,
    title: "Product Design & UX",
    desc: "Design systems, prototypes & conversion-focused UI.",
    path: "/services#design",
  },
  {
    icon: HiChartBar,
    title: "Performance Ads & Marketing",
    desc: "Google Ads, Meta (IG/FB) Ads, SEO & lead-gen funnels.",
    path: "/services#marketing",
  },
];

const MegaMenu: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const location = useLocation();

  useEffect(() => {
    setActiveMenu(null);
  }, [location.pathname]);

  const handleEnter = (key: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(key);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveMenu(null), 120);
  };

  return (
    <div className="flex items-center gap-1" onMouseLeave={handleLeave}>
      {navItems.map((item) => {
        const isActive =
          item.path === "/"
            ? location.pathname === "/"
            : !!item.path && location.pathname.startsWith(item.path);

        if (!item.hasMega) {
          return (
            <Link
              key={item.title}
              to={item.path || "/"}
              className={`relative px-3 py-2 rounded-lg text-[13.5px] font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? "text-[#0052FF]"
                  : "text-[#334155] hover:text-[#0A0F1F]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[#0052FF]/[0.07] -z-10"
                />
              )}
              {item.title}
            </Link>
          );
        }

        const isOpen = activeMenu === item.megaType;
        return (
          <div
            key={item.title}
            className="relative"
            onMouseEnter={() => item.megaType && handleEnter(item.megaType)}
          >
            <Link
              to={item.path || "/"}
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-[13.5px] font-medium transition-colors whitespace-nowrap ${
                isOpen || isActive
                  ? "text-[#0052FF] bg-[#0052FF]/[0.06]"
                  : "text-[#334155] hover:text-[#0A0F1F] hover:bg-[#F1F5F9]"
              }`}
            >
              <span>{item.title}</span>
              <HiChevronDown
                className={`text-xs transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#0052FF]" : "text-[#64748B]"
                }`}
              />
            </Link>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50 w-[640px] max-w-[calc(100vw-2rem)]"
                >
                  <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_24px_60px_-20px_rgba(10,15,31,0.18)]">
                    {item.megaType === "services" && (
                      <>
                        <div className="grid grid-cols-2 gap-1.5">
                          {serviceMenuItems.map((svc) => {
                            const Icon = svc.icon;
                            return (
                              <Link
                                key={svc.title}
                                to={svc.path}
                                onClick={() => setActiveMenu(null)}
                                className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[#F5F7FB]"
                              >
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0052FF] group-hover:border-[#0052FF]/30 group-hover:bg-[#0052FF]/[0.05] transition-colors">
                                  <Icon className="text-base" />
                                </div>
                                <div>
                                  <div className="text-[13px] font-semibold text-[#0A0F1F] group-hover:text-[#0052FF] transition-colors">
                                    {svc.title}
                                  </div>
                                  <p className="mt-0.5 text-[11.5px] leading-snug text-[#64748B]">
                                    {svc.desc}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                        <div className="mt-3 flex items-center justify-between border-t border-[#EEF2F6] pt-3 px-2">
                          <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#64748B]">
                            Full-cycle engineering pods
                          </span>
                          <Link
                            to="/services"
                            onClick={() => setActiveMenu(null)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0052FF] hover:text-[#003FD1]"
                          >
                            <span>View all services</span>
                            <HiArrowUpRight className="text-xs" />
                          </Link>
                        </div>
                      </>
                    )}

                    {item.megaType === "products" && (
                      <>
                        <div className="grid grid-cols-2 gap-1.5">
                          {productCategories.map((cat) => {
                            const Icon = cat.icon;
                            return (
                              <Link
                                key={cat.id}
                                to={cat.path}
                                onClick={() => setActiveMenu(null)}
                                className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[#F5F7FB]"
                              >
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#5B2EFF] group-hover:border-[#5B2EFF]/30 group-hover:bg-[#5B2EFF]/[0.05] transition-colors">
                                  <Icon className="text-base" />
                                </div>
                                <div>
                                  <div className="text-[13px] font-semibold text-[#0A0F1F] group-hover:text-[#0052FF] transition-colors">
                                    {cat.label}
                                  </div>
                                  <p className="mt-0.5 text-[11.5px] leading-snug text-[#64748B]">
                                    {cat.desc}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                        <div className="mt-3 flex items-center justify-between border-t border-[#EEF2F6] pt-3 px-2">
                          <div className="flex items-center gap-4 text-xs">
                            <Link
                              to="/resources"
                              onClick={() => setActiveMenu(null)}
                              className="text-[#475569] hover:text-[#0A0F1F] font-medium"
                            >
                              Resources
                            </Link>
                            <Link
                              to="/insights"
                              onClick={() => setActiveMenu(null)}
                              className="text-[#475569] hover:text-[#0A0F1F] font-medium"
                            >
                              Insights
                            </Link>
                            <Link
                              to="/internships"
                              onClick={() => setActiveMenu(null)}
                              className="text-[#475569] hover:text-[#0A0F1F] font-medium"
                            >
                              Internships
                            </Link>
                          </div>
                          <Link
                            to="/products"
                            onClick={() => setActiveMenu(null)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0052FF] hover:text-[#003FD1]"
                          >
                            <span>Browse catalog</span>
                            <HiArrowUpRight className="text-xs" />
                          </Link>
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

export default MegaMenu;
