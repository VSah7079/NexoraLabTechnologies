import React from "react";
import { Link } from "react-router-dom";
import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaXTwitter,
  FaGithub,
} from "react-icons/fa6";
import {
  HiEnvelope,
  HiPhone,
  HiMapPin,
  HiArrowUp,
  HiArrowUpRight,
  HiDocumentArrowDown,
} from "react-icons/hi2";
import Logo from "../Navbar/Logo";
import { useModal } from "@/context/ModalContext";

const capabilityLinks = [
  { name: "Web & SaaS Engineering", path: "/services#software" },
  { name: "Mobile App Development", path: "/services#mobile" },
  { name: "AI & Automation Systems", path: "/services#ai" },
  { name: "Cloud, DevOps & APIs", path: "/services#cloud" },
  { name: "Product Design & UX", path: "/services#design" },
  { name: "Turnkey Products", path: "/products" },
];

const studioLinks = [
  { name: "About the Studio", path: "/about" },
  { name: "Selected Work", path: "/portfolio" },
  { name: "Solutions", path: "/solutions" },
  { name: "Client Reviews", path: "/testimonials" },
  { name: "Engineering Insights", path: "/insights" },
  { name: "Careers", path: "/careers" },
  { name: "Internships", path: "/internships" },
];

const resourceLinks = [
  { name: "Start a Project", path: "/quote" },
  { name: "Book a Discovery Call", path: "/meeting" },
  { name: "Developer Resources", path: "/resources" },
  { name: "AI Resume Analyzer", path: "/resume-analyzer" },
  { name: "ATS Score Checker", path: "/ats-score" },
  { name: "AI Mock Interview", path: "/interview" },
  { name: "Contact Us", path: "/contact" },
];

const socialLinks = [
  { icon: <FaLinkedinIn />, href: "https://www.linkedin.com/company/135297535/", label: "LinkedIn" },
  { icon: <FaInstagram />, href: "https://www.instagram.com/nexoralabtechnology/", label: "Instagram" },
  { icon: <FaFacebookF />, href: "https://www.facebook.com/profile.php?id=61592465423073", label: "Facebook" },
  { icon: <FaYoutube />, href: "https://www.youtube.com/@NexoraLabTechnologies", label: "YouTube" },
  { icon: <FaXTwitter />, href: "https://x.com/nexoralab", label: "X" },
  { icon: <FaGithub />, href: "https://github.com/NexoraLab", label: "GitHub" },
];

const Footer: React.FC = () => {
  const { openBrochureModal, openQuoteModal } = useModal();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-[#070B18] text-slate-300">
      {/* Brand-logo gradient hairline */}
      <div
        className="h-[3px] w-full"
        style={{
          background:
            "linear-gradient(90deg, #00B8FF 0%, #0052FF 48%, #5B2EFF 100%)",
        }}
      />

      {/* Subtle architectural pixel accent top-right (echoing logo mark) */}
      <div
        className="pointer-events-none absolute top-10 right-8 hidden lg:grid grid-cols-5 gap-2 opacity-25"
        aria-hidden="true"
      >
        {[
          0, 0, 0, 1, 2,
          0, 0, 1, 2, 0,
          0, 2, 0, 1, 0,
          1, 0, 2, 0, 0,
        ].map((v, i) => (
          <span
            key={i}
            className="h-3 w-3 rounded-[2px]"
            style={{
              backgroundColor:
                v === 1 ? "#00B8FF" : v === 2 ? "#5B2EFF" : "transparent",
            }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Top brand statement strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/[0.08]">
          <div className="max-w-xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#38C9FF] mb-3">
              Ready to ship?
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-[-0.03em] leading-[1.1] font-['Space_Grotesk']">
              Let&apos;s build something durable, fast, and unmistakably yours.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={openQuoteModal}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0052FF] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#1966FF] cursor-pointer"
            >
              <span>Start a Project</span>
              <HiArrowUpRight className="text-sm" />
            </button>
            <button
              onClick={openBrochureModal}
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.15] bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-white/[0.09] cursor-pointer"
            >
              <HiDocumentArrowDown className="text-base text-[#38C9FF]" />
              <span>Agency Deck</span>
            </button>
          </div>
        </div>

        {/* Link Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-12 border-b border-white/[0.08]">
          <div className="lg:col-span-4 space-y-5">
            <Logo variant="dark" size="lg" />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Independent software engineering &amp; AI product studio helping
              founders and enterprises design, build, and scale modern digital
              products.
            </p>

            <div className="space-y-2.5 text-sm">
              <a
                href="mailto:nexoralabtechnologies@gmail.com"
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <HiEnvelope className="text-[#38C9FF] shrink-0" />
                <span>nexoralabtechnologies@gmail.com</span>
              </a>
              <a
                href="tel:+917079884369"
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <HiPhone className="text-[#38C9FF] shrink-0" />
                <span>+91 70798 84369</span>
              </a>
              <div className="flex items-center gap-2.5 text-slate-400">
                <HiMapPin className="text-[#38C9FF] shrink-0" />
                <span>Siwan, Bihar 841226, India • Serving Globally</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-slate-400 transition-colors hover:border-[#00B8FF]/50 hover:text-white text-xs"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-400 mb-4">
              Capabilities
            </h4>
            <ul className="space-y-2.5 text-sm">
              {capabilityLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-400 mb-4">
              Studio
            </h4>
            <ul className="space-y-2.5 text-sm">
              {studioLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-400 mb-4">
              Connect &amp; Tools
            </h4>
            <ul className="space-y-2.5 text-sm">
              {resourceLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-slate-300 font-medium">
              NexoraLab Technologies
            </span>
            . Engineered with precision.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">
              Terms
            </Link>
            <Link to="/refund-policy" className="hover:text-white transition-colors">
              Refunds
            </Link>
            <Link to="/admin" className="hover:text-[#38C9FF] transition-colors">
              Admin
            </Link>
            <button
              onClick={scrollToTop}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.04] text-slate-300 hover:border-white/30 hover:text-white transition-colors cursor-pointer"
              aria-label="Scroll to top"
            >
              <HiArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
