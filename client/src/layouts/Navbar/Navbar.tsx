import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { HiBars3, HiXMark, HiArrowRight } from "react-icons/hi2";
import Logo from "./Logo";
import MegaMenu from "./MegaMenu";
import MobileDrawer from "./MobileDrawer";
import { ScrollProgressBar, MagneticButton } from "@/components/common/MotionPrimitives";
import { useModal } from "@/context/ModalContext";

const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openQuoteModal } = useModal();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-[1000] w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/92 backdrop-blur-2xl border-b border-[#E2E8F0] shadow-[0_10px_30px_-18px_rgba(10,15,31,0.22)]"
            : "bg-white/82 backdrop-blur-lg border-b border-[#E2E8F0]/60"
        }`}
      >
        {/* Scroll-linked Framer Motion brand ribbon progress line */}
        <ScrollProgressBar />

        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex h-[68px] items-center justify-between gap-4">
            <Logo size="md" variant="light" />

            <nav className="hidden lg:flex items-center">
              <MegaMenu />
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                to="/meeting"
                className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-lg text-[13px] font-semibold text-[#334155] hover:text-[#0A0F1F] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap"
              >
                Book a Call
              </Link>

              <MagneticButton strength={0.18} className="hidden sm:inline-flex">
                <button
                  onClick={openQuoteModal}
                  className="nx-btn-primary px-4 py-2.5 text-[13px] whitespace-nowrap"
                >
                  <span>Start Project</span>
                  <HiArrowRight className="text-xs" />
                </button>
              </MagneticButton>

              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={() => setMobileOpen((v) => !v)}
                className="flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0A0F1F] hover:bg-[#F5F7FB] transition-colors cursor-pointer"
                aria-label="Toggle Menu"
              >
                {mobileOpen ? <HiXMark size={20} /> : <HiBars3 size={20} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      <MobileDrawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
};

export default Navbar;
