import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { HiBars3, HiXMark, HiArrowRight, HiAcademicCap } from "react-icons/hi2";
import Logo from "./Logo";
import MegaMenu from "./MegaMenu";
import MobileDrawer from "./MobileDrawer";
import { ScrollProgressBar, MagneticButton } from "@/components/common/MotionPrimitives";
import { useModal } from "@/context/ModalContext";
import { internAuthService, INTERN_AUTH_EVENT, type InternStudent } from "@/services/internAuth.service";

const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [student, setStudent] = useState<InternStudent | null>(() =>
    internAuthService.isLoggedIn() ? internAuthService.getStudent() : null
  );
  const { openQuoteModal } = useModal();
  const location = useLocation();

  useEffect(() => {
    const sync = () =>
      setStudent(internAuthService.isLoggedIn() ? internAuthService.getStudent() : null);
    window.addEventListener(INTERN_AUTH_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(INTERN_AUTH_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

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

            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/internship-portal"
                title={student ? `Open ${student.name}'s Dashboard` : "Student Portal"}
                className={
                  student
                    ? "hidden sm:inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border border-[#DCE5F5] bg-[#F4F7FF] text-[12.5px] font-semibold text-[#0A0F1F] hover:border-[#0052FF] hover:bg-[#EEF4FF] transition-colors whitespace-nowrap"
                    : "hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DCE5F5] bg-[#F4F7FF] text-[12.5px] font-semibold text-[#0052FF] hover:bg-[#0052FF] hover:text-white transition-colors whitespace-nowrap"
                }
              >
                {student ? (
                  <>
                    <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#0A1B4D] to-[#0052FF] text-[11px] font-bold text-white shrink-0">
                      {student.name.trim().charAt(0).toUpperCase()}
                      <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                    </span>
                    <span className="max-w-[100px] truncate">{student.name.trim().split(" ")[0]}</span>
                  </>
                ) : (
                  <>
                    <HiAcademicCap className="text-sm" />
                    <span>Student Portal</span>
                  </>
                )}
              </Link>

              <Link
                to="/meeting"
                className="hidden xl:inline-flex items-center px-3 py-2 rounded-lg text-[13px] font-semibold text-[#334155] hover:text-[#0A0F1F] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap"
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
