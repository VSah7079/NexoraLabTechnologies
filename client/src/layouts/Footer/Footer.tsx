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
  HiDocumentArrowDown,
} from "react-icons/hi2";
import Logo from "../Navbar/Logo";
import { useModal } from "@/context/ModalContext";

const companyLinks = [
  { name: "About NexoraLab", path: "/about" },
  { name: "Client Testimonials & Reviews", path: "/testimonials" },
  { name: "Products Catalog", path: "/products" },
  { name: "Technical Resources", path: "/resources" },
  { name: "Client Portfolio", path: "/portfolio" },
  { name: "Engineering Insights", path: "/insights" },
  { name: "Internship Campaign 2026", path: "/internships" },
  { name: "Careers (We're Hiring)", path: "/careers" },
  { name: "Contact Headquarters", path: "/contact" },
  { name: "Book Engineering Call", path: "/meeting" },
  { name: "Request Project Quote", path: "/quote" },
];

const solutionsLinks = [
  { name: "AI Smart Hiring & ATS Suite", path: "/solutions" },
  { name: "On-Demand Delivery & Logistics", path: "/solutions" },
  { name: "Telehealth & EHR Medical Platform", path: "/solutions" },
  { name: "Multi-Vendor E-Commerce Platform", path: "/solutions" },
  { name: "FinTech Neo-Banking & Wallet", path: "/solutions" },
  { name: "Enterprise Custom CRM & ERP", path: "/solutions" },
];

const serviceLinks = [
  { name: "Custom Software Engineering", path: "/services#software" },
  { name: "Web & Enterprise Portals", path: "/services#software" },
  { name: "Mobile Apps (iOS & Android)", path: "/services#software" },
  { name: "AWS Cloud & DevOps Automation", path: "/services#cloud" },
  { name: "Generative AI & Data Intelligence", path: "/services#ai" },
  { name: "Salesforce Consulting & LWC", path: "/services#salesforce" },
  { name: "UI/UX & Product Design Studio", path: "/services#design" },
  { name: "Digital Marketing, SEO & PPC", path: "/services#marketing" },
];

const engagementAndResourcesLinks = [
  { name: "Dedicated Development Teams", path: "/services" },
  { name: "Fixed-Scope MVP Delivery", path: "/quote" },
  { name: "IT Staff Augmentation Pods", path: "/contact" },
  { name: "SaaS MVP Cost Estimator", path: "/resources#budget-calculators" },
  { name: "Cloud & Terraform Blueprints", path: "/resources#cloud-iac-blueprints" },
  { name: "Security & Compliance Guides", path: "/resources#security-compliance" },
  { name: "Free Developer & AI Tools", path: "/resources#interactive-ai-tools" },
];

const socialLinks = [
  { icon: <FaLinkedinIn />, href: "https://www.linkedin.com/company/135297535/", label: "LinkedIn" },
  { icon: <FaInstagram />, href: "https://www.instagram.com/nexoralabtechnology/", label: "Instagram" },
  { icon: <FaFacebookF />, href: "https://www.facebook.com/profile.php?id=61592465423073", label: "Facebook" },
  { icon: <FaYoutube />, href: "https://www.youtube.com/@NexoraLabTechnologies", label: "YouTube" },
  { icon: <FaXTwitter />, href: "https://x.com/nexoralab", label: "Twitter" },
  { icon: <FaGithub />, href: "https://github.com/NexoraLab", label: "GitHub" },
];

const Footer: React.FC = () => {
  const { openBrochureModal } = useModal();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#05060A] pt-20 pb-10 border-t border-white/[0.08] text-slate-300">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-14 border-b border-white/[0.06]">
          {/* 1. Brand Col */}
          <div className="lg:col-span-3 space-y-4">
            <Logo />
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8]">
              Custom Software &amp; Product Agency
            </p>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              Full-cycle software development agency in Siwan, Bihar, India. We engineer custom web apps, mobile apps, enterprise SaaS, and cloud infrastructure for global clients.
            </p>

            {/* Direct Contacts */}
            <div className="space-y-2 text-xs pt-2">
              <div className="flex items-start gap-2 text-slate-300">
                <HiMapPin className="text-[#38BDF8] text-sm shrink-0 mt-0.5" />
                <span>Siwan, Bihar 841226, India</span>
              </div>
              <a
                href="mailto:nexoralabtechnologies@gmail.com"
                className="flex items-center gap-2 text-slate-300 hover:text-white transition"
              >
                <HiEnvelope className="text-[#38BDF8] text-sm shrink-0" />
                <span>nexoralabtechnologies@gmail.com</span>
              </a>
              <a
                href="tel:+917079884369"
                className="flex items-center gap-2 text-slate-300 hover:text-white transition"
              >
                <HiPhone className="text-[#38BDF8] text-sm shrink-0" />
                <span>+91 70798 84369</span>
              </a>
            </div>

            {/* Socials */}
            <div className="flex flex-wrap gap-2 pt-2">
              {socialLinks.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-400 transition hover:border-white/[0.2] hover:text-white text-xs"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* 2. Solutions Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.12em] text-slate-200 mb-4">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-xs">
              {solutionsLinks.map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.path}
                    className="text-slate-400 hover:text-white transition-colors leading-snug block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Services Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.12em] text-slate-200 mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs">
              {serviceLinks.map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.path}
                    className="text-slate-400 hover:text-white transition-colors leading-snug block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Engagement & Resources */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.12em] text-slate-200 mb-4">
              Engagement &amp; Blueprints
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 mb-4">
              {engagementAndResourcesLinks.map((tool, idx) => (
                <li key={idx}>
                  <Link to={tool.path} className="hover:text-white transition flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[#38BDF8]/70 shrink-0" />
                    <span>{tool.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 5. Company & Insights (2 cols) */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <h4 className="text-[11px] font-mono uppercase tracking-[0.12em] text-slate-200 mb-4">
                Company
              </h4>
              <ul className="space-y-2.5 text-xs">
                {companyLinks.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      to={item.path}
                      className="text-slate-400 hover:text-white transition-colors leading-snug block"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Download Brochure Button */}
            <button
              onClick={openBrochureModal}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-white/[0.04] border border-white/[0.1] py-2.5 text-xs font-semibold text-white transition hover:bg-white/[0.08] hover:border-white/[0.2] cursor-pointer"
            >
              <HiDocumentArrowDown className="text-sm text-[#00D2FF]" />
              <span>Company Brochure</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} <span className="text-slate-300 font-medium">NexoraLab Technologies</span>. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-white transition">Terms of Service</Link>
            <Link to="/refund-policy" className="hover:text-white transition">Refund Policy</Link>
            <Link to="/admin" className="hover:text-[#00D2FF] text-slate-500 font-medium transition">
              Admin
            </Link>

            <button
              onClick={scrollToTop}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-400 transition hover:border-white/[0.2] hover:text-white cursor-pointer"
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