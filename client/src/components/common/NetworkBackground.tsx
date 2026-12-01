import React from "react";

const NetworkBackground: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none bg-[#07080D]"
      style={{ zIndex: -1 }}
    >
      {/* Clean Architectural Blueprint Grid */}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 85% 70% at 50% 15%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 70% at 50% 15%, #000 35%, transparent 100%)",
        }}
      />

      {/* Subtle Top Studio Zenith Light */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1000px] h-[520px] rounded-full opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(37, 99, 235, 0.16) 0%, rgba(56, 189, 248, 0.05) 45%, transparent 72%)",
        }}
      />
    </div>
  );
};

export default NetworkBackground;
