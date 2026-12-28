import React from "react";

const stack = [
  "React 19",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "Python",
  "Flutter",
  "React Native",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "AWS",
  "Docker",
  "Kubernetes",
  "Terraform",
  "Tailwind CSS",
  "Gemini AI",
  "OpenAI",
];

const TechnologyPartners: React.FC = () => {
  const doubled = [...stack, ...stack];

  return (
    <section className="relative bg-[#070B18] py-8 overflow-hidden border-y border-white/[0.08]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 mb-4">
        <p className="text-center text-[10.5px] font-mono uppercase tracking-[0.2em] text-slate-400">
          Battle-tested modern stack we ship in production
        </p>
      </div>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#070B18] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#070B18] to-transparent z-10" />

        <div className="nx-marquee flex items-center gap-8 sm:gap-12">
          {doubled.map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-8 sm:gap-12 shrink-0"
            >
              <span className="text-sm sm:text-base font-semibold tracking-[-0.01em] text-slate-200 font-['Space_Grotesk'] whitespace-nowrap">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-[1px] bg-[#00B8FF]/70 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnologyPartners;
