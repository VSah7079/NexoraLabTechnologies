import React from "react";
import { Link } from "react-router-dom";
import { HiArrowUpRight } from "react-icons/hi2";
import { aboutTechImg } from "@/assets/images";

const principles = [
  {
    num: "01",
    title: "Architecture before aesthetics",
    desc: "Clean domain modeling, predictable APIs, and strict TypeScript foundations ensure your product stays fast as features multiply.",
  },
  {
    num: "02",
    title: "Design that earns trust",
    desc: "We strip away clutter and decorative noise. Every screen is built for clarity, fast task completion, and strong brand recall.",
  },
  {
    num: "03",
    title: "Senior ownership, zero handoffs",
    desc: "You talk directly with the engineers and designers shipping your code — weekly demos, shared repos, and honest timelines.",
  },
];

const About: React.FC = () => {
  return (
    <section className="relative bg-[#F6F8FC] py-20 lg:py-28 border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Eyebrow + Photo */}
          <div className="lg:col-span-5 space-y-6">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#0052FF]" />
              01 / The Studio
            </span>

            <div className="relative">
              <div
                className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border border-[#0052FF]/25 bg-[#0052FF]/[0.04]"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
                <img
                  src={aboutTechImg}
                  alt="NexoraLab Technologies engineering studio"
                  className="h-[340px] sm:h-[380px] w-full object-cover"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 text-xs text-[#64748B] font-mono">
              <span>HQ · Siwan, Bihar, India</span>
              <span>Global Delivery · IST / UTC</span>
            </div>
          </div>

          {/* Right: Editorial Statement + Principles */}
          <div className="lg:col-span-7 space-y-8 lg:pt-8">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0A0F1F] tracking-[-0.035em] leading-[1.1] font-['Space_Grotesk']">
              A focused engineering agency built for founders who care about{" "}
              <span className="text-[#0052FF]">craft and speed.</span>
            </h2>

            <p className="text-base sm:text-[17px] text-[#475569] leading-[1.7] max-w-2xl">
              Most agencies bury simple ideas under layers of account managers
              and bloated templates. NexoraLab works differently: lean squads of
              product thinkers, full-stack builders, and cloud engineers who
              treat your launch like their own.
            </p>

            <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
              {principles.map((p) => (
                <div
                  key={p.num}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-5"
                >
                  <div className="sm:col-span-1 text-xs font-mono font-semibold text-[#0052FF] pt-1">
                    {p.num}
                  </div>
                  <div className="sm:col-span-4 text-[15px] font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                    {p.title}
                  </div>
                  <div className="sm:col-span-7 text-sm text-[#475569] leading-relaxed">
                    {p.desc}
                  </div>
                </div>
              ))}
            </div>

            <div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A0F1F] hover:text-[#0052FF] transition-colors group"
              >
                <span>Read more about our team &amp; culture</span>
                <HiArrowUpRight className="text-base transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
