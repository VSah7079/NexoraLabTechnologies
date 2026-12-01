import React from "react";
import { Link } from "react-router-dom";
import {
  HiCheckCircle,
  HiArrowUpRight,
  HiCpuChip,
  HiBuildingOffice,
  HiTruck,
  HiShoppingBag,
  HiHeart,
  HiCurrencyDollar,
  HiClock,
} from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { useModal } from "@/context/ModalContext";
import {
  aiSolutionsImg,
  logisticsDeliveryImg,
  telehealthImg,
  ecommerceMarketplaceImg,
  mobileFintechImg,
  enterpriseErpImg,
} from "@/assets/images";

const turnkeySolutions = [
  {
    id: "ai-hiring",
    icon: HiCpuChip,
    image: aiSolutionsImg,
    badge: "NexoraLab Flagship Suite",
    title: "AI Talent Intelligence & Smart Hiring Suite",
    desc: "Complete end-to-end recruitment infrastructure with sub-15ms resume parsing, neural ATS scoring, automated candidate ranking, and AI voice mock interviews.",
    features: [
      "Real-Time ATS Parsing & Semantic Keyword Extraction",
      "Dynamic Radar Skill Gap Benchmark",
      "Automated Candidate Shortlisting & Recruiter Dashboard",
      "Voice & Coding AI Mock Interview Simulator",
    ],
    timeline: "Ready to Deploy / Custom API in 1 Week",
    link: "/resume-analyzer",
  },
  {
    id: "ondemand-delivery",
    icon: HiTruck,
    image: logisticsDeliveryImg,
    badge: "Hyperlocal & Logistics",
    title: "On-Demand Delivery & Fleet Dispatch Stacks",
    desc: "Scalable turnkey platform for food delivery, grocery, courier, and freight logistics with real-time GPS tracking, automated driver dispatching, and dynamic route optimization.",
    features: [
      "Customer App (iOS / Android / Web)",
      "Driver / Courier Companion App with Route Guidance",
      "Merchant / Restaurant Storefront Console",
      "Super-Admin Operations & Real-Time Heatmap Dispatch",
    ],
    timeline: "Full Launch in 4–6 Weeks",
  },
  {
    id: "telehealth",
    icon: HiHeart,
    image: telehealthImg,
    badge: "HIPAA Compliant",
    title: "Telehealth & Remote Patient Monitoring Platform",
    desc: "Secure medical consultation platform featuring WebRTC HD video appointments, electronic health record (EHR) sync, e-prescriptions, and biometric wearable integration.",
    features: [
      "Sub-100ms HD Video & Audio Medical Rooms",
      "Digital Prescription Generator with Pharmacy Dispatch",
      "Patient Medical Records & Vitals Telemetry Sync",
      "Doctor Scheduling & Automated Reminder Sequences",
    ],
    timeline: "Full Launch in 6–8 Weeks",
  },
  {
    id: "ecommerce-marketplace",
    icon: HiShoppingBag,
    image: ecommerceMarketplaceImg,
    badge: "Multi-Vendor Scale",
    title: "Multi-Vendor Marketplace & Operations ERP",
    desc: "Next.js 16 high-speed marketplace powering thousands of vendor storefronts, automated multi-currency checkout, dynamic commissions, and automated inventory sync.",
    features: [
      "Vendor Self-Serve Dashboard & Product Manager",
      "Automated Stripe / Razorpay Split Payments",
      "Elasticsearch Sub-20ms Catalog Filtering",
      "Integrated Warehouse & Courier Tracking APIs",
    ],
    timeline: "Full Launch in 4–6 Weeks",
  },
  {
    id: "fintech-wallet",
    icon: HiCurrencyDollar,
    image: mobileFintechImg,
    badge: "PCI-DSS Level 1 Ready",
    title: "FinTech Digital Wallet & Micro-Lending Suite",
    desc: "Resilient digital banking framework featuring double-entry ledger architecture, peer-to-peer transfers, virtual debit cards, and automated credit risk scoring.",
    features: [
      "Zero-Discrepancy Double-Entry Transaction Ledger",
      "KYC / AML Biometric Identity Verification",
      "Instant P2P Transfers & QR Code Merchant Pay",
      "Automated Loan Origination & Repayment Schedules",
    ],
    timeline: "Full Launch in 8–10 Weeks",
  },
  {
    id: "enterprise-crm",
    icon: HiBuildingOffice,
    image: enterpriseErpImg,
    badge: "Salesforce & Custom ERP",
    title: "Enterprise CRM & Custom Workflow Automation",
    desc: "Tailored operational engines connecting CRM leads, ERP inventory, finance approvals, and employee HR workflows into a unified executive glass pane.",
    features: [
      "Bi-Directional API Sync with Salesforce, SAP & HubSpot",
      "Role-Based Access Control (RBAC) & Single Sign-On (SSO)",
      "Automated CPQ Quotation & Invoice Generators",
      "Real-Time Executive Revenue Forecasts",
    ],
    timeline: "Full Launch in 4–6 Weeks",
  },
];

const SolutionsPage: React.FC = () => {
  const { openQuoteModal } = useModal();

  return (
    <>
      <SEO
        title="Enterprise Solutions & Accelerator Kits | NexoraLab Technologies"
        description="Explore turnkey enterprise technology stacks: AI talent intelligence, on-demand logistics, telemedicine, multi-vendor marketplaces, fintech wallets, and enterprise ERP from NexoraLab Technologies."
        keywords={[
          "enterprise software solutions",
          "industry technology accelerators",
          "fintech wallet app architecture",
          "telehealth HIPAA compliant software",
          "supply chain logistics management system",
          "edtech LMS platform solution",
          "AI talent suite solutions",
          "NexoraLab enterprise accelerators",
        ]}
        canonical="https://nexoralabtechnologies.in/solutions"
      />

      <div className="relative min-h-screen bg-transparent pt-36 sm:pt-40 md:pt-44 pb-24">
        {/* Subtle top radial spotlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[380px] rounded-full bg-[#0066FF]/[0.08] blur-[160px] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#00D2FF]">Enterprise Solutions</span>
          </div>

          {/* Hero Header */}
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00D2FF]" />
              <span>Turnkey Industry Accelerators</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] tracking-[-0.03em] font-['Outfit']">
              Pre-engineered{" "}
              <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
                enterprise software stacks
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-2xl">
              Accelerate time-to-market by up to 60% with battle-tested architectural frameworks customized around your exact business rules and brand.
            </p>
          </div>

          {/* Solutions Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {turnkeySolutions.map((sol) => {
              const Icon = sol.icon;
              return (
                <div
                  key={sol.id}
                  className="rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/85 overflow-hidden backdrop-blur-xl transition-all duration-200 hover:border-white/[0.18] hover:bg-[#0d1426] flex flex-col justify-between h-full group shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                >
                  <div>
                    {/* Visual Mockup Banner */}
                    <div className="relative h-44 w-full overflow-hidden bg-slate-900 border-b border-white/[0.08]">
                      <img
                        src={sol.image}
                        alt={sol.title}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1d] via-[#0a0f1d]/35 to-transparent" />
                      <span className="absolute top-3 right-3 rounded-md bg-[#050814]/85 border border-white/[0.12] px-2.5 py-1 text-[10px] font-mono text-[#00D2FF] backdrop-blur-md">
                        {sol.badge}
                      </span>
                      <div className="absolute bottom-3 left-4 flex h-9 w-9 items-center justify-center rounded-lg bg-[#050814]/90 border border-white/[0.12] text-[#00D2FF] text-lg backdrop-blur-md">
                        <Icon />
                      </div>
                    </div>

                    <div className="p-6 pb-0">
                      <h3 className="text-lg font-semibold text-white group-hover:text-[#00D2FF] transition-colors leading-snug font-['Outfit']">
                        {sol.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed font-normal">
                        {sol.desc}
                      </p>
                    </div>

                    <div className="p-6 pt-5">
                      <div className="pt-4 border-t border-white/[0.06] space-y-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-2">
                          Core Architecture Features
                        </span>
                        {sol.features.map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                            <HiCheckCircle className="text-[#00D2FF] text-sm shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-white/[0.02] border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                      <HiClock className="text-[#00D2FF]" />
                      {sol.timeline}
                    </span>
                    <button
                      onClick={openQuoteModal}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00A3FF] px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_18px_-6px_rgba(0,102,255,0.45)] hover:brightness-110 cursor-pointer transition"
                    >
                      <span>Request Demo</span>
                      <HiArrowUpRight />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Pre-Footer CTA */}
          <div className="mt-20 rounded-2xl border border-white/[0.1] bg-gradient-to-b from-[#0c1428] to-[#070b16] p-8 sm:p-14 text-center flex flex-col items-center justify-center gap-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white max-w-2xl font-['Outfit'] tracking-[-0.02em]">
              Need a Custom Stacking Architecture?
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
              We tailor every solution to your exact database schema, branding, and regional payment integrations.
            </p>
            <button
              onClick={openQuoteModal}
              className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00A3FF] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(0,102,255,0.5)] transition hover:brightness-110 active:scale-[0.98] cursor-pointer"
            >
              Consult Solutions Team →
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SolutionsPage;
