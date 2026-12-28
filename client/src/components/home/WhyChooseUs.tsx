import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HiCheck, HiXMark } from "react-icons/hi2";
import { Reveal } from "@/components/common/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const rows = [
  {
    feature: "Direct access to builders",
    nexora: "Chat daily with your engineers & designer",
    typical: "Filtered through account managers",
  },
  {
    feature: "Delivery visibility",
    nexora: "Live staging demo every Friday",
    typical: "Monthly status slide decks",
  },
  {
    feature: "Code ownership & quality",
    nexora: "100% IP transfer, TypeScript & CI/CD",
    typical: "Vendor lock-in or messy handoffs",
  },
  {
    feature: "Pricing transparency",
    nexora: "Fixed milestone or clear monthly pod",
    typical: "Surprise change orders & hidden hours",
  },
  {
    feature: "Post-launch readiness",
    nexora: "Monitoring, docs & optional SLA pod",
    typical: "Disappears right after invoice clears",
  },
];

const WhyChooseUs: React.FC = () => {
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".compare-row", {
        x: -20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: tableRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, tableRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative bg-white py-20 lg:py-28 border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl space-y-4 mb-12">
          <span className="nx-eyebrow">
            <span className="h-2 w-2 rounded-[2px] bg-[#00B8FF]" />
            06 / Why NexoraLab
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#0A0F1F] tracking-[-0.035em] leading-[1.08] font-['Space_Grotesk']">
            Built like an internal product team, priced like a smart partner.
          </h2>
        </Reveal>

        <div
          ref={tableRef}
          className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_18px_46px_-24px_rgba(10,15,31,0.14)]"
        >
          <div className="grid grid-cols-12 border-b border-[#E2E8F0] bg-[#F6F8FC] px-6 py-4 text-[11px] font-mono uppercase tracking-[0.12em]">
            <div className="col-span-5 sm:col-span-4 text-[#64748B]">
              Dimension
            </div>
            <div className="col-span-7 sm:col-span-4 text-[#0052FF] font-semibold">
              NexoraLab Studio
            </div>
            <div className="hidden sm:block sm:col-span-4 text-[#94A3B8]">
              Typical Agency
            </div>
          </div>

          <div className="divide-y divide-[#EEF2F6]">
            {rows.map((r) => (
              <div
                key={r.feature}
                className="compare-row grid grid-cols-12 gap-y-2 px-6 py-5 items-center hover:bg-[#F5F8FF]/80 transition-colors"
              >
                <div className="col-span-12 sm:col-span-4 text-sm font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                  {r.feature}
                </div>
                <div className="col-span-12 sm:col-span-4 flex items-center gap-2.5 text-sm font-medium text-[#0A0F1F]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0052FF]/12 text-[#0052FF]">
                    <HiCheck className="text-xs font-bold" />
                  </span>
                  <span>{r.nexora}</span>
                </div>
                <div className="col-span-12 sm:col-span-4 flex items-center gap-2.5 text-sm text-[#64748B]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F1F5F9] text-[#94A3B8]">
                    <HiXMark className="text-xs" />
                  </span>
                  <span>{r.typical}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
