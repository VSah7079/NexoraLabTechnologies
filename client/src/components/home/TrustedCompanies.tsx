import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaMicrosoft,
  FaAws,
  FaMeta,
  FaStripe,
  FaSalesforce,
  FaDocker,
  FaReact,
  FaPython,
  FaBrain,
  FaBolt,
} from "react-icons/fa6";
import {
  SiGooglecloud,
  SiRazorpay,
  SiKubernetes,
  SiPostgresql,
  SiRedis,
  SiNextdotjs,
  SiFlutter,
  SiTypescript,
  SiTerraform,
  SiApachekafka,
} from "react-icons/si";
import {
  HiSparkles,
  HiShieldCheck,
  HiCheckBadge,
} from "react-icons/hi2";

interface PartnerItem {
  name: string;
  category: "cloud" | "ai" | "frameworks" | "fintech";
  tag: string;
  icon: React.ElementType;
  iconColor: string;
  badge: string;
}

const partners: PartnerItem[] = [
  {
    name: "Amazon AWS",
    category: "cloud",
    tag: "Multi-Region Cloud Infrastructure",
    icon: FaAws,
    iconColor: "text-[#FF9900]",
    badge: "Cloud",
  },
  {
    name: "Microsoft Azure",
    category: "cloud",
    tag: "Enterprise Cloud & Microservices",
    icon: FaMicrosoft,
    iconColor: "text-[#00A4EF]",
    badge: "Cloud",
  },
  {
    name: "Google Cloud",
    category: "cloud",
    tag: "BigQuery, Vertex & Compute Mesh",
    icon: SiGooglecloud,
    iconColor: "text-[#4285F4]",
    badge: "Infra",
  },
  {
    name: "OpenAI Models",
    category: "ai",
    tag: "LLM Orchestration & RAG Pipelines",
    icon: FaBrain,
    iconColor: "text-[#10A37F]",
    badge: "AI",
  },
  {
    name: "Meta Tech",
    category: "frameworks",
    tag: "React Core & Business Platform",
    icon: FaMeta,
    iconColor: "text-[#0668E1]",
    badge: "Platform",
  },
  {
    name: "Stripe Payments",
    category: "fintech",
    tag: "Global Multi-Currency Billing",
    icon: FaStripe,
    iconColor: "text-[#635BFF]",
    badge: "FinTech",
  },
  {
    name: "Razorpay Enterprise",
    category: "fintech",
    tag: "India Banking & Smart Checkout",
    icon: SiRazorpay,
    iconColor: "text-cyan-400",
    badge: "FinTech",
  },
  {
    name: "Kubernetes (K8s)",
    category: "cloud",
    tag: "Zero-Downtime Container Mesh",
    icon: SiKubernetes,
    iconColor: "text-[#326CE5]",
    badge: "DevOps",
  },
  {
    name: "Docker Containers",
    category: "cloud",
    tag: "OCI Microservices & CI/CD",
    icon: FaDocker,
    iconColor: "text-[#2496ED]",
    badge: "DevOps",
  },
  {
    name: "PostgreSQL Cluster",
    category: "ai",
    tag: "ACID Database & pgvector Index",
    icon: SiPostgresql,
    iconColor: "text-[#4169E1]",
    badge: "Vector DB",
  },
  {
    name: "Redis Enterprise",
    category: "ai",
    tag: "Sub-Millisecond Cache & PubSub",
    icon: SiRedis,
    iconColor: "text-[#DC382D]",
    badge: "Cache",
  },
  {
    name: "Salesforce Cloud",
    category: "fintech",
    tag: "CRM Data & Enterprise Connectors",
    icon: FaSalesforce,
    iconColor: "text-[#00A1E0]",
    badge: "CRM",
  },
  {
    name: "React 19 & Next.js",
    category: "frameworks",
    tag: "High-Velocity Frontend Architecture",
    icon: FaReact,
    iconColor: "text-[#00D2FF]",
    badge: "Frontend",
  },
  {
    name: "Python & FastAPI",
    category: "ai",
    tag: "High-Throughput AI Backend APIs",
    icon: FaPython,
    iconColor: "text-[#3776AB]",
    badge: "Backend",
  },
  {
    name: "Flutter & RN",
    category: "frameworks",
    tag: "60fps Cross-Platform Mobile Apps",
    icon: SiFlutter,
    iconColor: "text-sky-400",
    badge: "Mobile",
  },
  {
    name: "TypeScript 5+",
    category: "frameworks",
    tag: "Type-Safe Enterprise Contracts",
    icon: SiTypescript,
    iconColor: "text-[#3178C6]",
    badge: "Core",
  },
  {
    name: "Apache Kafka",
    category: "cloud",
    tag: "Real-Time Event Streaming",
    icon: SiApachekafka,
    iconColor: "text-white",
    badge: "Streaming",
  },
  {
    name: "Terraform IaC",
    category: "cloud",
    tag: "Automated Cloud Provisioning",
    icon: SiTerraform,
    iconColor: "text-[#844FBA]",
    badge: "IaC",
  },
];

const stats = [
  {
    label: "Production Deployments",
    value: "150+",
    sub: "Enterprise SaaS & Cloud Apps",
    icon: HiCheckBadge,
    color: "text-[#00D2FF]",
  },
  {
    label: "Cloud Uptime SLA",
    value: "99.99%",
    sub: "High-Availability AWS & K8s",
    icon: HiShieldCheck,
    color: "text-emerald-400",
  },
  {
    label: "AI Neural Latency",
    value: "<15ms",
    sub: "Sub-Second LLM & OCR Engines",
    icon: FaBolt,
    color: "text-[#3B82F6]",
  },
  {
    label: "IP & Code Transfer",
    value: "100%",
    sub: "Full Source & Commercial Rights",
    icon: HiSparkles,
    color: "text-[#00D2FF]",
  },
];

const filterTabs = [
  { id: "all", label: "All Ecosystem" },
  { id: "cloud", label: "Cloud & DevOps" },
  { id: "ai", label: "AI & Vector DBs" },
  { id: "frameworks", label: "Web & Mobile" },
  { id: "fintech", label: "FinTech & CRM" },
];

const marqueeLogos = [
  { name: "AMAZON WEB SERVICES", icon: FaAws, color: "text-[#FF9900]" },
  { name: "MICROSOFT AZURE", icon: FaMicrosoft, color: "text-[#00A4EF]" },
  { name: "GOOGLE CLOUD", icon: SiGooglecloud, color: "text-[#4285F4]" },
  { name: "OPENAI MODELS", icon: FaBrain, color: "text-[#10A37F]" },
  { name: "STRIPE", icon: FaStripe, color: "text-[#635BFF]" },
  { name: "RAZORPAY", icon: SiRazorpay, color: "text-cyan-400" },
  { name: "DOCKER", icon: FaDocker, color: "text-[#2496ED]" },
  { name: "KUBERNETES", icon: SiKubernetes, color: "text-[#326CE5]" },
  { name: "POSTGRESQL", icon: SiPostgresql, color: "text-[#4169E1]" },
  { name: "REDIS", icon: SiRedis, color: "text-[#DC382D]" },
  { name: "REACT 19", icon: FaReact, color: "text-[#00D2FF]" },
  { name: "NEXT.JS 16", icon: SiNextdotjs, color: "text-white" },
];

const TrustedCompanies: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredPartners =
    activeFilter === "all"
      ? partners
      : partners.filter((p) => p.category === activeFilter);

  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] bg-[#040711]/70 py-20 sm:py-24 backdrop-blur-xl">
      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header Section: 2-Column Balanced Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00D2FF]" />
              <span>Enterprise Tech Ecosystem</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.12] tracking-[-0.03em] font-['Outfit']">
              Trusted across modern{" "}
              <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
                cloud &amp; AI stacks
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-2xl">
              High-growth startups and global teams partner with NexoraLab Technologies to architect resilient microservices, scalable web platforms, and production AI pipelines.
            </p>

            {/* Value Trust Tags */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {["Zero Vendor Lock-In", "SOC2 / GDPR Ready", "Dedicated Senior Pods"].map(
                (label, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-2 rounded-lg bg-white/[0.03] border border-white/[0.08] px-3 py-1.5 text-xs font-medium text-slate-300"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#00D2FF]" />
                    <span>{label}</span>
                  </span>
                )
              )}
            </div>
          </div>

          {/* Right Column: 2x2 Metric Cards */}
          <div className="lg:col-span-6 xl:col-span-5 grid grid-cols-2 gap-3.5 items-stretch">
            {stats.map((s, idx) => {
              const StatIcon = s.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/85 p-4 sm:p-5 backdrop-blur-xl transition-all duration-200 hover:border-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-mono text-slate-400">
                      {s.label}
                    </span>
                    <StatIcon className={`text-base shrink-0 ${s.color}`} />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold text-white font-['Outfit'] tracking-tight">
                      {s.value}
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500 font-normal leading-tight">
                      {s.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Filter Category Tabs */}
        <div className="mt-12 flex flex-wrap items-center gap-2 border-b border-white/[0.06] pb-5">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeFilter === tab.id
                  ? "bg-white text-[#050814]"
                  : "border border-white/[0.08] bg-white/[0.02] text-slate-400 hover:border-white/[0.18] hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Interactive Partner Logo Grid */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 items-stretch"
            >
              {filteredPartners.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <div
                    key={item.name}
                    className="group flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/80 p-4 sm:p-5 backdrop-blur-xl transition-all duration-200 hover:border-white/[0.18] hover:bg-[#0e1528] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08] text-xl">
                          <ItemIcon className={item.iconColor} />
                        </div>
                        <span className="rounded-md bg-white/[0.04] border border-white/[0.06] px-2 py-0.5 text-[10px] font-mono text-slate-400">
                          {item.badge}
                        </span>
                      </div>

                      <h3 className="text-sm font-semibold text-white group-hover:text-[#00D2FF] transition-colors font-['Outfit'] truncate">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-[11px] text-slate-400 leading-relaxed line-clamp-2 font-normal">
                        {item.tag}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-slate-500 font-mono">
                      <span className="flex items-center gap-1.5 text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Ready
                      </span>
                      <span>Enterprise</span>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Clean Marquee Ticker */}
        <div className="mt-14 pt-8 border-t border-white/[0.06] relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#050814] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#050814] to-transparent z-10 pointer-events-none" />

          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex w-max items-center gap-6 text-xs font-mono tracking-wider uppercase text-slate-400"
          >
            {[...marqueeLogos, ...marqueeLogos].map((item, index) => {
              const MarqueeIcon = item.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-2.5 rounded-lg border border-white/[0.07] bg-white/[0.02] px-4 py-2"
                >
                  <MarqueeIcon className={`text-sm ${item.color}`} />
                  <span className="text-slate-300 text-[11px] font-medium">{item.name}</span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TrustedCompanies;
