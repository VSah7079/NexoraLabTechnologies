import React from "react";

/**
 * Clean light architectural backdrop with subtle animated aurora orbs
 * pulled straight from the NexoraLab ribbon logo palette.
 */
const NetworkBackground: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none bg-white overflow-hidden"
      style={{ zIndex: -1 }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 nx-grid-light opacity-75"
        style={{
          maskImage:
            "radial-gradient(ellipse 85% 60% at 50% 0%, #000 32%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 60% at 50% 0%, #000 32%, transparent 100%)",
        }}
      />

      {/* Animated Cyan-Cobalt Orb (top-right) */}
      <div
        className="nx-aurora-orb -top-36 -right-24 h-[520px] w-[520px] opacity-[0.16]"
        style={{
          background:
            "radial-gradient(circle, #00B8FF 0%, #0052FF 48%, transparent 74%)",
        }}
      />

      {/* Animated Indigo-Violet Orb (top-left) */}
      <div
        className="nx-aurora-orb top-40 -left-32 h-[440px] w-[440px] opacity-[0.1]"
        style={{
          background:
            "radial-gradient(circle, #5B2EFF 0%, #0052FF 50%, transparent 74%)",
          animationDelay: "-5s",
        }}
      />
    </div>
  );
};

export default NetworkBackground;
