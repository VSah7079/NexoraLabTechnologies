import React from "react";
import { Link } from "react-router-dom";
import icon from "../../assets/logo/NexoraIcon.png";

interface LogoProps {
  className?: string;
  onClick?: () => void;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "light" | "dark";
}

/**
 * Crisp NexoraLab wordmark pairing the original folded-N pixel ribbon mark
 * with sharp vector typography so it renders cleanly on both light and dark canvases.
 */
const Logo: React.FC<LogoProps> = ({
  className = "",
  onClick,
  size = "md",
  variant = "light",
}) => {
  const iconSize =
    size === "sm"
      ? "h-7 w-7"
      : size === "lg"
      ? "h-10 w-10"
      : size === "xl"
      ? "h-12 w-12"
      : "h-8 w-8 sm:h-9 sm:w-9";

  const titleSize =
    size === "sm"
      ? "text-[17px]"
      : size === "lg"
      ? "text-[22px]"
      : size === "xl"
      ? "text-[26px]"
      : "text-[19px]";

  const isDark = variant === "dark";

  return (
    <Link
      to="/"
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 group shrink-0 ${className}`}
      aria-label="NexoraLab Technologies Home"
    >
      <img
        src={icon}
        alt="NexoraLab icon"
        className={`${iconSize} object-contain transition-transform duration-200 group-hover:scale-105`}
      />
      <div className="flex flex-col leading-none">
        <span
          className={`${titleSize} font-bold tracking-[-0.04em] font-['Space_Grotesk'] ${
            isDark ? "text-white" : "text-[#0A0F1F]"
          }`}
        >
          Nexora
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(120deg, #00A8FF 0%, #0052FF 55%, #5B2EFF 100%)",
            }}
          >
            Lab
          </span>
        </span>
        <span
          className={`mt-[2px] text-[8.5px] font-semibold uppercase tracking-[0.26em] font-['JetBrains_Mono'] ${
            isDark ? "text-slate-400" : "text-[#64748B]"
          }`}
        >
          Technologies
        </span>
      </div>
    </Link>
  );
};

export default Logo;
