import React from "react";
import { Link } from "react-router-dom";
import { HiArrowRight, HiMapPin, HiBriefcase, HiAcademicCap } from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { Reveal, SpotlightCard } from "@/components/common/MotionPrimitives";

const openings = [
  {
    title: "Full-Stack React & Node.js Engineer",
    type: "Full-Time",
    location: "Siwan / Remote (India)",
    exp: "1–3 Years",
    desc: "Own product screens, REST APIs, and production performance across client SaaS builds.",
  },
  {
    title: "Flutter / React Native Developer",
    type: "Full-Time",
    location: "Remote / Hybrid",
    exp: "1–3 Years",
    desc: "Build smooth 60fps iOS & Android apps with real-time tracking, payments, and clean UX.",
  },
  {
    title: "UI/UX Product Designer (Figma)",
    type: "Full-Time / Contract",
    location: "Remote",
    exp: "1+ Year",
    desc: "Craft sharp editorial interfaces, design systems, and clickable prototypes in Figma.",
  },
  {
    title: "Software & Growth Interns (24+ Roles)",
    type: "Unpaid Internship • Offer Letter + Certificate",
    location: "Siwan / Remote",
    exp: "Students & Freshers",
    desc: "Explore 24 tracks across Frontend, Backend, Full-Stack, Flutter, AI/ML, UI/UX, Digital Marketing, Ads, SEO, QA, DevOps, HR & Business.",
  },
];

const Careers: React.FC = () => {
  return (
    <div className="pt-28 sm:pt-32">
      <SEO
        title="Careers & Internships — NexoraLab Technologies"
        description="Join NexoraLab Technologies to build modern web platforms, mobile apps, and AI tools with a focused engineering team."
      />

      <section className="pb-14 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#0052FF]" />
              Careers &amp; Internships
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.06] font-['Space_Grotesk']">
              Do meaningful engineering with a{" "}
              <span className="nx-shimmer-text">small, sharp team.</span>
            </h1>
            <p className="text-base text-[#475569] leading-relaxed">
              We value ownership, clear thinking, and clean pull requests over
              endless status meetings.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 self-start lg:self-auto">
            <Link to="/internships" className="nx-btn-dark px-5 py-3 text-sm">
              <span>Explore 24 Internship Roles</span>
              <HiArrowRight className="text-xs" />
            </Link>
            <Link to="/internships/apply" className="nx-btn-primary">
              <HiAcademicCap className="text-base" />
              <span>Apply for Internship</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FC] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-4">
          {openings.map((job, idx) => (
            <Reveal key={job.title} delay={idx * 0.05} y={14}>
              <SpotlightCard className="nx-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                    <span className="rounded-md bg-[#0052FF]/10 px-2.5 py-0.5 font-semibold text-[#0052FF]">
                      {job.type}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#64748B]">
                      <HiMapPin className="text-xs" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#64748B]">
                      <HiBriefcase className="text-xs" />
                      {job.exp}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                    {job.title}
                  </h2>
                  <p className="text-sm text-[#475569]">{job.desc}</p>
                </div>

                <Link
                  to={job.title.includes("24+ Roles") ? "/internships" : "/internships/apply"}
                  state={{ role: job.title }}
                  className="nx-btn-dark self-start md:self-auto whitespace-nowrap px-5 py-2.5 text-xs"
                >
                  <span>{job.title.includes("24+ Roles") ? "View All Roles" : "Apply Now"}</span>
                  <HiArrowRight className="text-xs" />
                </Link>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Careers;
