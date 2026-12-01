import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  HiBars3,
  HiXMark,
  HiEnvelope,
  HiPhone,
  HiCalendar,
  HiSparkles,
  HiArrowRight,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";
import Logo from "./Logo";
import MegaMenu from "./MegaMenu";
import MobileDrawer from "./MobileDrawer";
import { useModal } from "@/context/ModalContext";

const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openQuoteModal } = useModal();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[1000] w-full transition-all duration-300 ${scrolled
          ? "bg-[#07080D]/92 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.75)]"
          : "bg-[#07080D]/75 backdrop-blur-xl border-b border-white/[0.06]"
          }`}
      >
        {/* Top Agency Utility Strip */}
        <div
          className={`hidden md:flex items-center justify-between border-b border-white/[0.06] bg-[#05060A] px-6 lg:px-10 text-[11px] font-medium text-slate-400 transition-all duration-300 ${scrolled ? "h-0 py-0 opacity-0 overflow-hidden border-none" : "h-9 opacity-100"
            }`}
        >
          {/* Left: Email & Agency Delivery Status */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <HiEnvelope className="text-[#38BDF8] text-xs" />
              <a
                href="mailto:nexoralabtechnologies@gmail.com"
                className="hover:text-white transition-colors"
              >
                nexoralabtechnologies@gmail.com
              </a>
            </div>

            <div className="hidden lg:flex items-center gap-4 text-slate-300 font-mono text-[10px]">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Dedicated Teams Open for Q2</span>
              </div>
              <span className="text-slate-700">|</span>
              <Link
                to="/internships"
                className="inline-flex items-center gap-1 text-[#38BDF8] hover:text-white transition-colors font-semibold"
              >
                <span>Internship Campaign 2026 Open →</span>
              </Link>
            </div>
          </div>

          {/* Right: Phone Contacts & WhatsApp */}
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-1.5">
              <a
                href="tel:+917079884369"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors font-mono text-[11px]"
              >
                <HiPhone className="text-[#38BDF8] text-xs" />
                <span>+91 70798 84369</span>
              </a>
              <span className="text-slate-600 text-[10px]">• Siwan, Bihar, India</span>
            </div>

            <a
              href="https://wa.me/917079884369?text=Hi%20NexoraLab%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20custom%20software%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors bg-emerald-500/[0.08] border border-emerald-500/20 px-2.5 py-0.5 rounded-md text-[10.5px] font-semibold"
            >
              <FaWhatsapp className="text-xs" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="relative flex h-[64px] items-center justify-between gap-4">
            {/* 1. Left: Brand Logo */}
            <div className="flex items-center shrink-0">
              <Logo size="md" />
            </div>

            {/* 2. Center: Desktop Navigation */}
            <nav className="hidden xl:flex items-center">
              <MegaMenu />
            </nav>

            {/* 3. Right: Action Buttons */}
            <div className="flex items-center gap-2.5 shrink-0">
              {/* Book Discovery Call */}
              <Link
                to="/meeting"
                className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-300 border border-white/[0.1] bg-white/[0.03] hover:border-white/[0.2] hover:text-white hover:bg-white/[0.06] transition-all whitespace-nowrap"
              >
                <HiCalendar className="text-[#38BDF8] text-sm shrink-0" />
                <span>Book Call</span>
              </Link>

              {/* High-Contrast Studio Primary CTA */}
              <button
                onClick={openQuoteModal}
                className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-[#07080D] bg-white hover:bg-slate-200 transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Start a Project</span>
                <HiArrowRight className="text-xs shrink-0" />
              </button>

              {/* Mobile Hamburger Button */}
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => setMobileOpen(!mobileOpen)}
                className="flex xl:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04] text-slate-200 transition hover:border-white/[0.2] hover:text-white cursor-pointer"
                aria-label="Toggle Mobile Menu"
              >
                {mobileOpen ? <HiXMark size={20} /> : <HiBars3 size={20} />}
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileDrawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
};

export default Navbar;