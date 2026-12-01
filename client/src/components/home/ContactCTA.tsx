import React from "react";
import { Link } from "react-router-dom";
import { HiArrowRight, HiCalendar } from "react-icons/hi2";
import { useModal } from "@/context/ModalContext";

const ContactCTA: React.FC = () => {
  const { openQuoteModal } = useModal();

  return (
    <section id="start-your-project" className="relative overflow-hidden bg-transparent py-16 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-b from-[#0c1428] to-[#070b16] p-8 sm:p-14 lg:p-16 text-center shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl">
          {/* Subtle Top Radial Spotlight */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[220px] rounded-full bg-[#0066FF]/15 blur-[110px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF] mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00D2FF]" />
              <span>Innovate • Build • Elevate</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.12] tracking-[-0.03em] font-['Outfit']">
              Ready to architect your next{" "}
              <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
                digital system?
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-400 leading-relaxed font-normal max-w-2xl mx-auto">
              Share your product roadmap, custom software goals, or AI automation requirements. Our solutions architects will deliver an actionable scope and timeline within 24 hours.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                onClick={openQuoteModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00A3FF] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(0,102,255,0.5)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] cursor-pointer"
              >
                <span>Request Project Estimate</span>
                <HiArrowRight className="text-base" />
              </button>

              <Link
                to="/meeting"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all duration-200 hover:border-white/[0.2] hover:bg-white/[0.07] hover:text-white"
              >
                <HiCalendar className="text-[#00D2FF]" />
                <span>Book Architecture Call</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
