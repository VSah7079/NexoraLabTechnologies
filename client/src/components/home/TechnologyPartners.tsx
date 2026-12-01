import React from "react";

const partners = [
  { name: "Amazon Web Services", tag: "Cloud Infrastructure" },
  { name: "Microsoft Azure", tag: "Enterprise Cloud" },
  { name: "Google Cloud", tag: "AI & BigQuery" },
  { name: "Meta Tech Provider", tag: "Business APIs" },
  { name: "Razorpay", tag: "Payment Systems" },
  { name: "Stripe", tag: "Global Payments" },
  { name: "PhonePe", tag: "FinTech Platform" },
];

const TechnologyPartners: React.FC = () => {
  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] bg-[#040711]/70 py-10 backdrop-blur-md">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="lg:w-44 shrink-0">
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-400 leading-snug">
              Technology <br />
              <span className="text-white font-semibold">Partners</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 flex-1">
            {partners.map((p, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3.5 py-2 transition hover:border-white/[0.18] hover:bg-white/[0.04]"
              >
                <span className="text-xs font-semibold text-white">{p.name}</span>
                <span className="text-[11px] text-slate-500 font-mono hidden sm:inline">• {p.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologyPartners;
