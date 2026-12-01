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
  { name: "HRTech & Talent Intelligence", icon: HiUserGroup },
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
    title: "Startups & Founders",
    desc: "Turn product ideas into production-ready MVPs with rapid 4-week sprint execution.",
  },
  {
    icon: HiBuildingStorefront,
    title: "Mid-Market Scaleups",
    desc: "Automate complex workflows, modernize architectures, and eliminate technical debt.",
  },
  {
    icon: HiBuildingOffice2,
    title: "Global Enterprises",
    desc: "Scale distributed microservices, integrate secure APIs, and protect corporate data.",
  },
  {
    icon: HiUserGroup,
    title: "Recruitment & HR Agencies",
    desc: "Deploy neural ATS screening, resume parsing, and automated candidate evaluations.",
  },
  {
    icon: HiSquare3Stack3D,
    title: "Product Companies",
    desc: "Augment engineering capacity with dedicated full-stack and AI developer pods.",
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
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00D2FF]" />
            <span>Industry Domains</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.12] tracking-[-0.03em] font-['Outfit']">
            Tailored software across{" "}
            <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
              global industries
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-2xl">
            We engineer custom platforms and AI pipelines aligned with the compliance, security, and scalability requirements of each vertical.
          </p>
        </div>

        {/* Industry Pill Grid */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 items-stretch">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3 h-full rounded-xl border border-white/[0.08] bg-[#0a0f1d]/80 p-4 backdrop-blur-md transition-all duration-200 hover:border-white/[0.18] hover:bg-[#0d1527]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-[#00D2FF] border border-white/[0.08]">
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
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 font-['Outfit']">Who We Work With</h3>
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
                  className="flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/80 p-5 sm:p-6 backdrop-blur-xl transition-all duration-200 hover:border-white/[0.16] hover:bg-[#0d1426] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-[#00D2FF] border border-white/[0.08] mb-4">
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
        <div className="mt-14 rounded-2xl border border-white/[0.09] bg-[#0a0f1d]/90 p-7 sm:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug font-['Outfit']">
                Built with <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">proven technologies</span>
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed">
                Modern frameworks, fault-tolerant cloud infrastructure, and battle-tested databases built for long-term scale.
              </p>
              <Link
                to="/services"
                className="mt-6 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#00D2FF] hover:text-white transition"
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
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#00D2FF] w-32 shrink-0">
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