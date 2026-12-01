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
        className={`fixed top-0 left-0 right-0 z-[1000] w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#050814]/90 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.7)]"
            : "bg-transparent"
        }`}
      >
        {/* Top Utility Contact Strip */}
        <div
          className={`hidden md:flex items-center justify-between border-b border-white/[0.06] bg-[#050814]/95 px-6 lg:px-10 text-[11px] font-medium text-slate-400 backdrop-blur-md transition-all duration-300 ${
            scrolled ? "h-0 py-0 opacity-0 overflow-hidden border-none" : "h-9 opacity-100"
          }`}
        >
          {/* Left: Email & Live Status */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <HiEnvelope className="text-[#00D2FF] text-xs" />
              <a
                href="mailto:nexoralabtechnologies@gmail.com"
                className="hover:text-white transition-colors"
              >
                nexoralabtechnologies@gmail.com
              </a>
            </div>

            <div className="hidden lg:flex items-center gap-2 text-slate-300 font-mono text-[10px]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              <span>Global Agile Engineering Pods Active</span>
            </div>
          </div>

          {/* Right: Phone Contacts & WhatsApp */}
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-1.5">
              <a
                href="tel:+917079884369"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors font-mono text-[11px]"
              >
                <HiPhone className="text-[#00D2FF] text-xs" />
                <span>+91 70798 84369</span>
              </a>
              <span className="text-slate-600 text-[10px]">• Siwan, Bihar, India</span>
            </div>

            <a
              href="https://wa.me/917079884369?text=Hi%20NexoraLab%20Technologies%2C%20I%20would%20like%20to%20inquire%20about%20your%20software%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors bg-emerald-500/[0.08] border border-emerald-500/20 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold"
            >
              <FaWhatsapp className="text-xs" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Main Navbar */}
        <div
          className={`mx-auto w-full max-w-[1440px] transition-all duration-300 ${
            scrolled ? "px-4 sm:px-6 lg:px-8 pt-0 pb-0" : "px-3 sm:px-6 pt-2.5"
          }`}
        >
          <div
            className={`relative flex h-[60px] sm:h-[64px] items-center justify-between gap-2 transition-all duration-300 ${
              scrolled
                ? "rounded-none border-0 bg-transparent shadow-none px-0"
                : "rounded-2xl border border-white/[0.09] bg-[#080d1c]/80 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl px-4 sm:px-5"
            }`}
          >
            {/* Subtle top hairline reflection */}
            {!scrolled && (
              <div className="absolute -top-[1px] left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
            )}

            {/* 1. Left: Brand Logo */}
            <div className="flex items-center shrink-0">
              <Logo size="md" />
            </div>

            {/* 2. Center: Desktop Mega Menu Navigation */}
            <nav className="hidden xl:flex items-center">
              <MegaMenu />
            </nav>

            {/* 3. Right: Action Buttons */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Book Consultation Button */}
              <Link
                to="/meeting"
                className="hidden lg:inline-flex items-center gap-1.5 px-3 2xl:px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-200 border border-white/[0.08] bg-white/[0.03] hover:border-white/[0.18] hover:text-white hover:bg-white/[0.06] transition-all duration-200 whitespace-nowrap"
              >
                <HiCalendar className="text-[#00D2FF] text-sm shrink-0" />
                <span className="xl:hidden 2xl:inline">Book Call</span>
                <span className="hidden xl:inline 2xl:hidden">Call</span>
              </Link>

              {/* Request Project Quote Primary Button */}
              <button
                onClick={openQuoteModal}
                className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 2xl:px-5 py-2 rounded-xl text-xs 2xl:text-[13px] font-semibold text-white bg-gradient-to-r from-[#0066FF] to-[#00A3FF] shadow-[0_1px_2px_rgba(0,0,0,0.4),0_8px_20px_-6px_rgba(0,102,255,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] cursor-pointer whitespace-nowrap"
              >
                <span>Request Quote</span>
                <HiArrowRight className="text-xs sm:text-sm shrink-0" />
              </button>

              {/* Mobile Hamburger Button */}
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => setMobileOpen(!mobileOpen)}
                className="flex xl:hidden h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-200 transition hover:border-white/[0.2] hover:text-white cursor-pointer"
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