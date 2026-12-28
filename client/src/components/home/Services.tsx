import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HiArrowUpRight, HiPlus } from "react-icons/hi2";
import { Reveal } from "@/components/common/MotionPrimitives";

const capabilities = [
  {
    id: "software",
    num: "01",
    title: "Custom Web & SaaS Engineering",
    summary:
      "Production dashboards, customer portals, and multi-tenant SaaS products engineered for speed and reliability.",
    timeline: "4–10 weeks",
    deliverables: [
      "React, Next.js & TypeScript frontends",
      "Node.js, Express, Go & Python APIs",
      "Multi-tenant RBAC, billing & audit logs",
      "Sub-second Core Web Vitals optimization",
    ],
    stack: ["React 19", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    href: "/services#software",
  },
  {
    id: "mobile",
    num: "02",
    title: "Mobile App Development",
    summary:
      "Smooth, dependable iOS and Android apps built with single-codebase velocity and native device polish.",
    timeline: "6–12 weeks",
    deliverables: [
      "Flutter & React Native cross-platform builds",
      "Offline caching, push notifications & biometrics",
      "Real-time maps, live chat & payment gateways",
      "App Store & Play Store submission support",
    ],
    stack: ["Flutter", "React Native", "Firebase", "Stripe / Razorpay"],
    href: "/services#mobile",
  },
  {
    id: "ai",
    num: "03",
    title: "Applied AI & Workflow Automation",
    summary:
      "Practical AI features embedded directly into your product — from document parsing and RAG search to smart assistants.",
    timeline: "3–8 weeks",
    deliverables: [
      "Private RAG & semantic vector search",
      "Automated resume, invoice & document extraction",
      "Internal AI copilots & support agents",
      "Evaluation harnesses & cost controls",
    ],
    stack: ["Gemini", "OpenAI", "Python", "pgvector", "LangChain"],
    href: "/services#ai",
  },
  {
    id: "design",
    num: "04",
    title: "Product Design & Design Systems",
    summary:
      "High-contrast interfaces, interactive Figma prototypes, and reusable component libraries teams love to ship with.",
    timeline: "2–5 weeks",
    deliverables: [
      "UX discovery flows & clickable prototypes",
      "Brand-aligned visual direction & UI kit",
      "Figma tokens synced to Tailwind CSS",
      "Conversion audits for existing products",
    ],
    stack: ["Figma", "Design Tokens", "Tailwind v4", "Framer Motion"],
    href: "/services#design",
  },
  {
    id: "cloud",
    num: "05",
    title: "Cloud Infrastructure & DevOps",
    summary:
      "Predictable deployments, zero-downtime releases, automated backups, and cost-tuned cloud architecture.",
    timeline: "2–6 weeks",
    deliverables: [
      "AWS, GCP & Vercel production architecture",
      "Docker containers & GitHub Actions CI/CD",
      "Monitoring, alerting & uptime hardening",
      "Database tuning, Redis caching & security audits",
    ],
    stack: ["AWS", "Docker", "Kubernetes", "Terraform", "Redis"],
    href: "/services#cloud",
  },
  {
    id: "teams",
    num: "06",
    title: "Dedicated Engineering Pods",
    summary:
      "Embed experienced full-stack engineers, designers, and QA directly into your Slack, Jira, and weekly release cadence.",
    timeline: "Monthly retainer",
    deliverables: [
      "Senior engineers onboarded in under 7 days",
      "Direct standups, PR reviews & sprint ownership",
      "Flexible scale-up or pause between milestones",
      "Full documentation & zero lock-in",
    ],
    stack: ["Full-Stack Pods", "QA Automation", "Tech Lead Oversight"],
    href: "/quote",
  },
];

const Services: React.FC = () => {
  const [openId, setOpenId] = useState<string>("software");

  return (
    <section className="relative bg-white py-20 lg:py-28 border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-4">
              <span className="nx-eyebrow">
                <span className="h-2 w-2 rounded-[2px] bg-[#00B8FF]" />
                02 / Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#0A0F1F] tracking-[-0.035em] leading-[1.08] font-['Space_Grotesk']">
                End-to-end product engineering under one roof.
              </h2>
            </div>

            <Link
              to="/services"
              className="nx-btn-secondary self-start md:self-auto"
            >
              <span>All Services</span>
              <HiArrowUpRight className="text-sm" />
            </Link>
          </div>
        </Reveal>

        {/* Clean Hairline Interactive Index with Framer Motion layoutId accent */}
        <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
          {capabilities.map((cap, idx) => {
            const isOpen = openId === cap.id;
            return (
              <Reveal key={cap.id} delay={idx * 0.04} y={14}>
                <div className="relative group">
                  {isOpen && (
                    <motion.span
                      layoutId="service-active-bar"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full"
                      style={{
                        background:
                          "linear-gradient(180deg, #00B8FF 0%, #0052FF 55%, #5B2EFF 100%)",
                      }}
                    />
                  )}

                  <button
                    onClick={() => setOpenId(isOpen ? "" : cap.id)}
                    className={`w-full py-6 sm:py-7 grid grid-cols-12 gap-4 items-center text-left cursor-pointer transition-all ${
                      isOpen ? "pl-5" : "pl-0 hover:pl-3"
                    }`}
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`col-span-2 sm:col-span-1 text-xs font-mono font-semibold transition-colors ${
                        isOpen
                          ? "text-[#0052FF]"
                          : "text-[#94A3B8] group-hover:text-[#0052FF]"
                      }`}
                    >
                      {cap.num}
                    </span>

                    <span
                      className={`col-span-8 sm:col-span-5 text-xl sm:text-2xl font-bold tracking-[-0.025em] font-['Space_Grotesk'] transition-colors ${
                        isOpen
                          ? "text-[#0052FF]"
                          : "text-[#0A0F1F] group-hover:text-[#0052FF]"
                      }`}
                    >
                      {cap.title}
                    </span>

                    <span className="hidden sm:block sm:col-span-4 text-sm text-[#64748B] line-clamp-2 pr-4">
                      {cap.summary}
                    </span>

                    <span className="hidden lg:block lg:col-span-1 text-[11px] font-mono text-[#64748B] text-right whitespace-nowrap">
                      {cap.timeline}
                    </span>

                    <span className="col-span-2 sm:col-span-1 flex justify-end">
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.2 }}
                        className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? "border-[#0052FF] bg-[#0052FF] text-white"
                            : "border-[#E2E8F0] bg-white text-[#0A0F1F] group-hover:border-[#0052FF] group-hover:text-[#0052FF]"
                        }`}
                      >
                        <HiPlus className="text-sm" />
                      </motion.span>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pt-1 pl-5 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                          <div className="lg:col-start-2 lg:col-span-5 space-y-4">
                            <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                              {cap.summary}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {cap.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md border border-[#E2E8F0] bg-[#F6F8FC] px-2.5 py-1 text-[11px] font-mono font-medium text-[#334155]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="lg:col-span-4 space-y-2.5">
                            <p className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#64748B]">
                              Typical Deliverables
                            </p>
                            <ul className="space-y-2">
                              {cap.deliverables.map((d) => (
                                <li
                                  key={d}
                                  className="flex items-start gap-2.5 text-sm text-[#0A0F1F]"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 rounded-[1px] bg-[#0052FF] shrink-0" />
                                  <span>{d}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="lg:col-span-2 flex lg:items-end lg:justify-end">
                            <Link
                              to={cap.href}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052FF] hover:text-[#003FD1] whitespace-nowrap"
                            >
                              <span>Learn more</span>
                              <HiArrowUpRight className="text-sm" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
