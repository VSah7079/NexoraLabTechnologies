import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiBars3, HiXMark, HiArrowRight } from "react-icons/hi2";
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
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[1000] w-full transition-all duration-200 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl border-b border-[#E2E8F0] shadow-[0_6px_24px_-16px_rgba(10,15,31,0.18)]"
            : "bg-white/88 backdrop-blur-md border-b border-[#E2E8F0]/70"
        }`}
      >
        {/* Subtle brand ribbon accent hairline (top 2px) */}
        <div
          className="h-[2px] w-full"
          style={{
            background:
              "linear-gradient(90deg, #00B8FF 0%, #0052FF 48%, #5B2EFF 100%)",
          }}
        />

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

              <button
                onClick={openQuoteModal}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#0052FF] px-4 py-2.5 text-[13px] font-semibold text-white transition-all hover:bg-[#0040CC] active:scale-[0.98] shadow-[0_6px_18px_-6px_rgba(0,82,255,0.5)] cursor-pointer whitespace-nowrap"
              >
                <span>Start Project</span>
                <HiArrowRight className="text-xs" />
              </button>

              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0A0F1F] hover:bg-[#F5F7FB] transition-colors cursor-pointer"
                aria-label="Toggle Menu"
              >
                {mobileOpen ? <HiXMark size={20} /> : <HiBars3 size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileDrawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
};

export default Navbar;
