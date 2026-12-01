import React from "react";
import { Link } from "react-router-dom";
import {
  HiSparkles,
  HiCheckCircle,
  HiArrowRight,
  HiCpuChip,
  HiShieldCheck,
  HiRocketLaunch,
  HiUsers,
  HiBuildingOffice2,
  HiMapPin,
  HiGlobeAlt,
} from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { useModal } from "@/context/ModalContext";
import aboutTechImg from "@/assets/images/about_tech_showcase_1788590253278.jpg";

const stats = [
  { value: "99.9%", label: "Platform Uptime SLA", sub: "Enterprise standard availability" },
  { value: "40+", label: "Scalable Production Systems", sub: "Web, mobile & cloud products" },
  { value: "50K+", label: "AI Resumes & Tests Processed", sub: "Proprietary AI Talent Suite" },
  { value: "24/7", label: "Client Support & Monitoring", sub: "Real-time incident response" },
];

const corePillars = [
  {
    icon: HiCpuChip,
    title: "Modern Full-Stack Engineering",
    desc: "We build on clean, typed codebases using React 19, Next.js, Node.js, FastAPI, Flutter, and PostgreSQL designed for sub-100ms response times.",
  },
  {
    icon: HiRocketLaunch,
    title: "Proprietary AI & Talent Intelligence",
    desc: "From sub-15ms ATS resume parsers to conversational mock interviewers, we harness cutting-edge LLMs and vector search for breakthrough efficiency.",
  },
  {
    icon: HiShieldCheck,
    title: "Security-First Architecture",
    desc: "Zero-Trust RBAC, AES-256 data encryption at rest, automated vulnerability scanning (VAPT), and strict SOC2/HIPAA compliance standards.",
  },
  {
    icon: HiUsers,
    title: "Dedicated Agile Engineering Pods",
    desc: "Our agile pods function as an extension of your in-house team with daily standups, Jira/Linear task transparency, and bi-weekly sprint demos.",
  },
];

const leadershipValues = [
  {
    num: "01",
    title: "Innovate Without Limits",
    desc: "We stay ahead of modern technology curves—adopting modern frameworks, generative AI agents, and serverless architectures before they become legacy.",
  },
  {
    num: "02",
    title: "Build with Precision",
    desc: "Every pixel, API endpoint, and database query is optimized for speed, fault tolerance, and effortless horizontal scalability under peak concurrency.",
  },
  {
    num: "03",
    title: "Elevate Global Brands",
    desc: "Our software doesn't just run; it accelerates business growth, reduces operational overhead by up to 60%, and turns visitors into loyal customers.",
  },
];

const operationsHighlights = [
  {
    title: "Corporate Headquarters",
    city: "Siwan, Bihar, India",
    address: "Siwan, Bihar 841226, India",
    desc: "Central engineering hub, product development, and software architecture operations.",
    badge: "Main HQ",
  },
  {
    title: "Direct Client Support",
    city: "Dedicated Communication",
    address: "Email: nexoralabtechnologies@gmail.com | Phone: +91 70798 84369",
    desc: "Direct communication with our engineering team for sprint updates, scoping, and support.",
    badge: "Active Support",
  },
  {
    title: "Agile Pod Cadence",
    city: "Sprint Engineering",
    address: "Bi-weekly sprint releases & live staging demos",
    desc: "Rigorous code review, automated testing, and transparent delivery pipelines.",
    badge: "Agile 2.0",
  },
];

const AboutUs: React.FC = () => {
  const { openQuoteModal, openBrochureModal } = useModal();

  return (
    <>
      <SEO
        title="About Us | NexoraLab Technologies - Innovate • Build • Elevate"
        description="Learn about NexoraLab Technologies, a premier software engineering agency headquartered in Siwan, Bihar, India building custom web apps, mobile solutions, cloud infrastructure, and proprietary AI talent intelligence tools."
        keywords={[
          "about NexoraLab Technologies",
          "software company in Siwan Bihar",
          "IT company in Bihar",
          "software founders Bihar Vikram Sah",
          "AI engineering agency India",
          "custom software consulting Siwan",
          "NexoraLab story and mission",
        ]}
        canonical="https://nexoralabtechnologies.in/about"
      />

      <div className="relative min-h-screen bg-transparent pt-36 sm:pt-40 md:pt-44 pb-24">
        {/* Subtle top spotlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[380px] rounded-full bg-[#0066FF]/[0.08] blur-[160px] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#00D2FF]">About Us</span>
          </div>

          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00D2FF]" />
                <span>About NexoraLab Technologies</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] tracking-[-0.03em] font-['Outfit']">
                Engineering the future of{" "}
                <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
                  enterprise software &amp; AI
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-2xl">
                NexoraLab Technologies is a full-cycle software engineering and consulting studio based in Siwan, Bihar, India. We partner with ambitious startups and enterprises to design, build, and scale resilient digital products.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-center gap-3.5 pt-1">
                <button
                  onClick={openQuoteModal}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00A3FF] px-6 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(0,102,255,0.5)] transition hover:brightness-110 active:scale-[0.98] cursor-pointer"
                >
                  <span>Start Your Project</span>
                  <HiArrowRight className="text-sm" />
                </button>
                <button
                  onClick={openBrochureModal}
                  className="w-full sm:w-auto rounded-xl border border-white/[0.1] bg-white/[0.03] px-6 py-3.5 text-xs sm:text-sm font-semibold text-slate-200 transition hover:border-white/[0.2] hover:bg-white/[0.07] hover:text-white cursor-pointer"
                >
                  Download Corporate Deck
                </button>
              </div>
            </div>

            {/* Showcase Image with Minimalist Overlay */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl border border-white/[0.1] bg-[#0a0f1d]/90 p-2.5 backdrop-blur-2xl overflow-hidden shadow-[0_24px_60px_-16px_rgba(0,0,0,0.8)]">
                <img
                  src={aboutTechImg}
                  alt="NexoraLab Engineering Hub"
                  className="w-full h-72 sm:h-88 object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-[#050814]/90 border border-white/[0.1] backdrop-blur-xl">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0066FF]/20 border border-[#00D2FF]/30 text-[#00D2FF]">
                      <HiBuildingOffice2 className="text-lg" />
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-white font-['Outfit'] truncate">NexoraLab Engineering Hub</h4>
                      <p className="text-[11px] text-slate-400 font-mono truncate">Siwan, Bihar 841226, India</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Stat Proof Metrics */}
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {stats.map((s, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/80 p-5 sm:p-6 backdrop-blur-xl transition hover:border-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                <div className="text-2xl sm:text-4xl font-bold text-white font-['Outfit'] tracking-tight">
                  {s.value}
                </div>
                <div className="mt-2">
                  <h3 className="text-xs sm:text-sm font-semibold text-[#00D2FF]">{s.label}</h3>
                  <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">{s.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Our Core Pillars */}
          <div className="mt-24 pt-20 border-t border-white/[0.06]">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]">
                How We Create Value
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white font-['Outfit'] tracking-[-0.02em]">
                The 4 Pillars of NexoraLab Engineering
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Architectural precision paired with domain expertise so every platform is secure, fast, and built to last.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
              {corePillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={idx}
                    className="group flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/85 p-6 backdrop-blur-xl transition-all duration-200 hover:border-white/[0.18] hover:bg-[#0d1426] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                  >
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#00D2FF] text-lg">
                        <Icon />
                      </div>
                      <h3 className="text-base font-semibold text-white mt-5 group-hover:text-[#00D2FF] transition-colors font-['Outfit']">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Philosophy / Values Section */}
          <div className="mt-20 rounded-2xl border border-white/[0.09] bg-[#0a0f1d]/90 p-7 sm:p-12 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <div className="max-w-3xl mb-10">
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]">
                Mission &amp; Vision
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-2 font-['Outfit']">
                Innovate. Build. Elevate.
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                Bridging complex software engineering with measurable business outcomes to turn technical bottlenecks into growth accelerators.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {leadershipValues.map((v, i) => (
                <div key={i} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-6 space-y-2.5">
                  <span className="font-mono text-lg font-semibold text-[#00D2FF]">
                    {v.num}
                  </span>
                  <h3 className="text-base font-semibold text-white font-['Outfit']">{v.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Operations & Headquarters Section */}
          <div className="mt-24 pt-20 border-t border-white/[0.06]">
            <div className="max-w-2xl space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]">
                Operations &amp; Delivery
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white font-['Outfit']">
                Headquarters &amp; Engineering Hub
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Based in Siwan, Bihar, India, delivering high-velocity software systems for businesses worldwide.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
              {operationsHighlights.map((hub, idx) => (
                <div
                  key={idx}
                  className="flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/85 p-6 backdrop-blur-xl hover:border-white/[0.16] transition shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-base font-semibold text-white font-['Outfit']">{hub.city}</span>
                      <span className="rounded-md bg-white/[0.04] border border-white/[0.08] px-2.5 py-0.5 text-[10px] font-mono text-[#00D2FF] shrink-0">
                        {hub.badge}
                      </span>
                    </div>
                    <h4 className="text-xs font-mono text-slate-400">{hub.title}</h4>
                    <p className="text-xs text-slate-200 mt-2.5 font-medium break-words">{hub.address}</p>
                  </div>
                  <p className="text-xs text-slate-400 mt-3 pt-3 border-t border-white/[0.06] leading-relaxed">{hub.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Pre-Footer CTA */}
          <div className="mt-20 rounded-2xl border border-white/[0.1] bg-gradient-to-b from-[#0c1428] to-[#070b16] p-8 sm:p-14 text-center flex flex-col items-center justify-center gap-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]">
              Start Your Journey
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-white max-w-2xl leading-tight font-['Outfit'] tracking-[-0.02em]">
              Ready to build your next breakthrough with NexoraLab?
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
              Connect with our principal solutions architects for a free 30-minute scope and architecture review.
            </p>
            <button
              onClick={openQuoteModal}
              className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00A3FF] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(0,102,255,0.5)] transition hover:brightness-110 active:scale-[0.98] cursor-pointer"
            >
              Request a Project Quote →
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUs;
