import React from "react";

/**
 * Clean light architectural backdrop replacing the legacy dark neon particle grid.
 * Subtle hairline coordinate grid + gentle top logo-blue ambient wash.
 */
const NetworkBackground: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none bg-white"
      style={{ zIndex: -1 }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 nx-grid-light opacity-75"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 55% at 50% 0%, #000 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 55% at 50% 0%, #000 30%, transparent 100%)",
        }}
      />
      <div
        className="absolute -top-48 right-[-8%] w-[640px] h-[420px] rounded-full opacity-[0.12] blur-3xl"
        style={{
          background:
            "radial-gradient(circle, #00B8FF 0%, #0052FF 45%, #5B2EFF 80%, transparent 100%)",
        }}
      />
    </div>
  );
};

export default NetworkBackground;
