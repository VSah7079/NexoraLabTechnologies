import React from "react";
import { Link } from "react-router-dom";
import { HiArrowRight, HiCalendar, HiCheckCircle } from "react-icons/hi2";
import { useModal } from "@/context/ModalContext";

const ContactCTA: React.FC = () => {
  const { openQuoteModal } = useModal();

  return (
    <section id="start-your-project" className="relative overflow-hidden bg-transparent py-16 sm:py-24 border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0D1017] p-8 sm:p-14 lg:p-16 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.06)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 text-left space-y-4">
              <div className="inline-flex items-center border-l-2 border-[#38BDF8] pl-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8]">
                <span>Start Building With NexoraLab</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.1] tracking-[-0.03em] font-['Outfit']">
                Have a software idea or{" "}
                <span className="bg-gradient-to-r from-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
                  product roadmap?
                </span>
              </h2>

              <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
                Share your goals with our engineering team. Within 24 hours, you will receive a clear system architecture recommendation, fixed milestone timeline, and transparent cost estimate.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <HiCheckCircle className="text-[#38BDF8] text-sm shrink-0" />
                  NDA signed before call
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <HiCheckCircle className="text-[#38BDF8] text-sm shrink-0" />
                  Proposal within 24 hours
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <HiCheckCircle className="text-[#38BDF8] text-sm shrink-0" />
                  No obligation estimate
                </span>
              </div>
            </div>

            {/* Right CTA Box */}
            <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#07080D] p-6 sm:p-7 space-y-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400 block">
                  Two Ways To Get Started
                </span>
                <h3 className="text-lg font-bold text-white mt-1">
                  Speak directly with an architect
                </h3>
              </div>

              <div className="space-y-3 pt-1">
                <button
                  onClick={openQuoteModal}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#07080D] px-6 py-3.5 text-sm font-bold transition-all hover:bg-slate-200 active:scale-[0.98] cursor-pointer"
                >
                  <span>Request Free Scope &amp; Quote</span>
                  <HiArrowRight className="text-base" />
                </button>

                <Link
                  to="/meeting"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#0D1017] px-6 py-3.5 text-sm font-semibold text-slate-200 transition-all hover:border-white/[0.25] hover:text-white"
                >
                  <HiCalendar className="text-[#38BDF8] text-base" />
                  <span>Book 30-Min Discovery Call</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
