import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { HiSparkles } from "react-icons/hi2";

const tools = [
  { label: "Resume Analyzer", path: "/resume-analyzer" },
  { label: "ATS Score", path: "/ats-score" },
  { label: "Resume Builder", path: "/resume-builder" },
  { label: "Portfolio Builder", path: "/portfolio-builder" },
  { label: "Skill Gap", path: "/skill-gap" },
  { label: "Career Coach", path: "/career-coach" },
  { label: "Salary Predictor", path: "/salary-prediction" },
  { label: "Mock Interview", path: "/interview" },
];

/**
 * Shared studio navigation strip uniting all 8 AI career tools
 * under the NexoraLab light-first brand header.
 */
const AIToolSwitcher: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <div className="w-full pt-[72px] bg-white border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
        <div className="inline-flex items-center gap-2 shrink-0">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#5B2EFF]/10 text-[#5B2EFF]">
            <HiSparkles className="text-sm" />
          </span>
          <span className="text-xs font-mono font-semibold uppercase tracking-[0.1em] text-[#0A0F1F]">
            AI Career Suite
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {tools.map((t) => {
            const active = pathname === t.path;
            return (
              <Link
                key={t.path}
                to={t.path}
                className={`relative whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "text-white"
                    : "text-[#475569] hover:text-[#0A0F1F] hover:bg-[#F1F5F9]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="ai-tool-active-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#0052FF]"
                  />
                )}
                <span className="relative z-10">{t.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AIToolSwitcher;
