import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HiHeart,
  HiCurrencyDollar,
  HiShoppingBag,
  HiAcademicCap,
  HiUserGroup,
  HiTruck,
  HiBuildingOffice2,
  HiFilm,
  HiRocketLaunch,
  HiBuildingStorefront,
  HiSquare3Stack3D,
  HiArrowRight,
  HiCpuChip,
} from "react-icons/hi2";

const industries = [
  { name: "FinTech & Banking", icon: HiCurrencyDollar },
  { name: "Enterprise SaaS & CRM", icon: HiCpuChip },
  { name: "Healthcare & MedTech", icon: HiHeart },
  { name: "E-Commerce & Marketplaces", icon: HiShoppingBag },
  { name: "EdTech & Learning Platforms", icon: HiAcademicCap },
  { name: "Logistics & Supply Chain", icon: HiTruck },
  { name: "Real Estate & PropTech", icon: HiBuildingOffice2 },
  { name: "Media & OTT Streaming", icon: HiFilm },
];

const audiences = [
  {
    icon: HiRocketLaunch,
    title: "Funded Startups & Founders",
    desc: "Turn product specs into production-ready web & mobile MVPs with disciplined 4–8 week sprints.",
  },
  {
    icon: HiBuildingStorefront,
    title: "Mid-Market Scaleups",
    desc: "Automate manual workflows, modernize aging tech stacks, and eliminate technical bottlenecks.",
  },
  {
    icon: HiBuildingOffice2,
    title: "Enterprise IT Teams",
    desc: "Architect distributed APIs, integrate ERP/CRM platforms, and deploy secure cloud infrastructure.",
  },
  {
    icon: HiShoppingBag,
    title: "D2C & Retail Brands",
    desc: "Launch high-converting custom storefronts, omnichannel inventory sync, and seamless checkouts.",
  },
  {
    icon: HiSquare3Stack3D,
    title: "Software Product Companies",
    desc: "Scale roadmap velocity immediately with dedicated senior full-stack, mobile, and QA engineers.",
  },
];

const techStack = [
  {
    category: "Web & SaaS",
    items: ["React 19", "Next.js 16", "Node.js", "TypeScript", "Go", "PostgreSQL"],
  },
  {
    category: "Mobile",
    items: ["Flutter", "React Native", "iOS (Swift)", "Android (Kotlin)", "Firebase"],
  },
  {
    category: "AI & Data",
    items: ["Python", "FastAPI", "OpenAI / Claude API", "PyTorch", "Pinecone", "pgvector"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS EKS", "Microsoft Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform"],
  },
];

const Industries: React.FC = () => {
  return (
    <section id="industries" className="relative overflow-hidden bg-transparent py-20 sm:py-28">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center border-l-2 border-[#38BDF8] pl-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8]">
            <span>Industries &amp; Clients</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.12] tracking-[-0.03em] font-['Outfit']">
            Software tailored across{" "}
            <span className="bg-gradient-to-r from-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
              high-growth industries
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-2xl">
            We engineer custom platforms and cloud systems aligned with the compliance, security, and performance demands of each vertical.
          </p>
        </div>

        {/* Industry Pill Grid */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 items-stretch">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3 h-full rounded-xl border border-white/[0.08] bg-[#0D1017] p-4 transition-all duration-200 hover:border-white/[0.18] hover:bg-[#131722]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-[#38BDF8] border border-white/[0.08]">
                  <Icon className="text-lg" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-white leading-snug">
                  {ind.name}
                </span>
              </div>
            );
          })}
        </div>

        {/* Who We Work With */}
        <div className="mt-20">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 font-['Outfit']">Who We Partner With</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {audiences.map((aud, idx) => {
              const Icon = aud.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06, duration: 0.35 }}
                  className="flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-[#0D1017] p-5 sm:p-6 transition-all duration-200 hover:border-white/[0.16] hover:bg-[#131722] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-[#38BDF8] border border-white/[0.08] mb-4">
                      <Icon className="text-lg" />
                    </div>
                    <h4 className="text-base font-semibold text-white font-['Outfit']">{aud.title}</h4>
                    <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {aud.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Built With Proven Technologies Card */}
        <div className="mt-14 rounded-2xl border border-white/[0.09] bg-[#0D1017] p-7 sm:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug font-['Outfit']">
                Built with <span className="bg-gradient-to-r from-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">proven technologies</span>
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed">
                Modern frameworks, fault-tolerant cloud infrastructure, and battle-tested databases built for long-term scale.
              </p>
              <Link
                to="/services"
                className="mt-6 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#38BDF8] hover:text-white transition"
              >
                <span>View Full Technology Stack</span>
                <HiArrowRight />
              </Link>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {techStack.map((stack, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#38BDF8] w-32 shrink-0">
                    {stack.category}
                  </span>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                    {stack.items.map((item, i) => (
                      <span
                        key={i}
                        className="rounded-md bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 font-mono text-[11px]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Industries;