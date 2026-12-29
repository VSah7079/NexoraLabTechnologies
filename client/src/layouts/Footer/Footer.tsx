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
import { useSiteContent } from "@/context/ContentContext";
import { openCookieSettings } from "@/utils/cookies";

const capabilityLinks = [
  { name: "Web & SaaS Engineering", path: "/services#software" },
  { name: "Mobile App Development", path: "/services#mobile" },
  { name: "Performance Ads & Marketing", path: "/services#marketing" },
  { name: "SEO & Social Media Growth", path: "/services#seo" },
  { name: "AI & Automation Systems", path: "/services#ai" },
  { name: "Branding & UI/UX Design", path: "/services#design" },
  { name: "Cloud, DevOps & AMC", path: "/services#cloud" },
];

const studioLinks = [
  { name: "About the Studio", path: "/about" },
  { name: "Selected Work & Ads Results", path: "/portfolio" },
  { name: "Pricing & Retainers", path: "/pricing" },
  { name: "Solutions", path: "/solutions" },
  { name: "Client Reviews", path: "/testimonials" },
  { name: "Engineering Insights", path: "/insights" },
  { name: "Internships (Certificate)", path: "/internships" },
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
  const { settings } = useSiteContent();

  const liveEmail = settings?.contactEmail || "nexoralabtechnologies@gmail.com";
  const livePhone = settings?.contactPhone || "+91 63617 02571";
  const telHref = `tel:${livePhone.replace(/[^+\d]/g, "")}`;
  const liveAddress = settings?.hqAddress || "Siwan, Bihar 841226, India";
  const liveCompany = settings?.companyName || "NexoraLab Technologies";
  const liveSocials = socialLinks.map((s) => {
    const raw = s.label.toLowerCase();
    const key = (raw === "x" ? "twitter" : raw) as keyof NonNullable<typeof settings>["socialLinks"];
    const override = settings?.socialLinks?.[key];
    return override ? { ...s, href: override } : s;
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-[#F2F6FC] text-[#334155] border-t border-[#DCE5F5]">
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
        className="pointer-events-none absolute top-10 right-8 hidden lg:grid grid-cols-5 gap-2 opacity-30"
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
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#DCE5F5]">
          <div className="max-w-xl">
            <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#0052FF] mb-3">
              Ready to ship?
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A0F1F] tracking-[-0.03em] leading-[1.1] font-['Space_Grotesk']">
              Let&apos;s build something durable, fast, and unmistakably yours.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={openQuoteModal}
              className="nx-btn-primary px-6 py-3"
            >
              <span>Start a Project</span>
              <HiArrowUpRight className="text-sm" />
            </button>
            <button
              onClick={openBrochureModal}
              className="nx-btn-secondary px-5 py-3"
            >
              <HiDocumentArrowDown className="text-base text-[#0052FF]" />
              <span>Agency Deck</span>
            </button>
          </div>
        </div>

        {/* Link Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-12 border-b border-[#DCE5F5]">
          <div className="lg:col-span-4 space-y-5">
            <Logo variant="light" size="lg" />
            <p className="text-sm text-[#475569] leading-relaxed max-w-sm">
              Independent software engineering &amp; AI product studio helping
              founders and enterprises design, build, and scale modern digital
              products.
            </p>

            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${liveEmail}`}
                className="flex items-center gap-2.5 text-[#0A0F1F] font-medium hover:text-[#0052FF] transition-colors"
              >
                <HiEnvelope className="text-[#0052FF] shrink-0" />
                <span>{liveEmail}</span>
              </a>
              <a
                href={telHref}
                className="flex items-center gap-2.5 text-[#0A0F1F] font-medium hover:text-[#0052FF] transition-colors"
              >
                <HiPhone className="text-[#0052FF] shrink-0" />
                <span>{livePhone}</span>
              </a>
              <div className="flex items-center gap-2.5 text-[#475569]">
                <HiMapPin className="text-[#0052FF] shrink-0" />
                <span>{liveAddress} • Serving Globally</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {liveSocials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#334155] transition-colors hover:border-[#0052FF] hover:text-[#0052FF] text-xs"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[#0A0F1F] mb-4">
              Capabilities
            </h4>
            <ul className="space-y-2.5 text-sm">
              {capabilityLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-[#475569] hover:text-[#0052FF] font-medium transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[#0A0F1F] mb-4">
              Studio
            </h4>
            <ul className="space-y-2.5 text-sm">
              {studioLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-[#475569] hover:text-[#0052FF] font-medium transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[#0A0F1F] mb-4">
              Connect &amp; Tools
            </h4>
            <ul className="space-y-2.5 text-sm">
              {resourceLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-[#475569] hover:text-[#0052FF] font-medium transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Local Service Coverage Strip (Bihar & Global) */}
        <div className="py-5 border-b border-[#DCE5F5] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#475569]">
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0052FF]">
            Serving Across Bihar &amp; Worldwide
          </span>
          <p className="sm:text-right">
            Siwan • Patna • Muzaffarpur • Gaya • Chapra • Gopalganj • Darbhanga • Bhagalpur • Purnia • Remote Global
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-[#0A0F1F] font-semibold">
              {liveCompany}
            </span>
            . Engineered with precision.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link to="/privacy-policy" className="hover:text-[#0052FF] font-medium transition-colors">
              Privacy
            </Link>
            <Link to="/terms-of-service" className="hover:text-[#0052FF] font-medium transition-colors">
              Terms
            </Link>
            <Link to="/refund-policy" className="hover:text-[#0052FF] font-medium transition-colors">
              Refunds
            </Link>
            <button
              onClick={openCookieSettings}
              className="hover:text-[#0052FF] font-medium transition-colors cursor-pointer"
            >
              Cookies
            </button>
            <Link to="/admin" className="hover:text-[#0052FF] font-medium transition-colors">
              Admin
            </Link>
            <button
              onClick={scrollToTop}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#0A0F1F] hover:border-[#0052FF] hover:text-[#0052FF] transition-colors cursor-pointer"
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
