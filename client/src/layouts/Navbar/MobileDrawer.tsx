import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { HiXMark, HiArrowRight, HiPhone, HiEnvelope, HiAcademicCap, HiArrowRightOnRectangle } from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";
import Logo from "./Logo";
import { useModal } from "@/context/ModalContext";
import { internAuthService, INTERN_AUTH_EVENT, type InternStudent } from "@/services/internAuth.service";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const primaryLinks = [
  { label: "Home", path: "/" },
  { label: "Services & Ads", path: "/services" },
  { label: "Selected Work", path: "/portfolio" },
  { label: "Pricing & Plans", path: "/pricing" },
  { label: "Products", path: "/products" },
  { label: "Internships (Certificate)", path: "/internships" },
  { label: "Solutions", path: "/solutions" },
  { label: "About Studio", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const secondaryLinks = [
  { label: "Book a Discovery Call", path: "/meeting" },
  { label: "Engineering Insights", path: "/insights" },
  { label: "Student Portal / Login", path: "/internship-portal" },
  { label: "Apply Internship", path: "/internships/apply" },
  { label: "Client Reviews", path: "/testimonials" },
  { label: "AI Resume Analyzer", path: "/resume-analyzer" },
];

const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, onClose }) => {
  const { openQuoteModal } = useModal();
  const navigate = useNavigate();
  const [student, setStudent] = useState<InternStudent | null>(() =>
    internAuthService.isLoggedIn() ? internAuthService.getStudent() : null
  );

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

  const handleStartProject = () => {
    onClose();
    openQuoteModal();
  };

  const handleStudentLogout = () => {
    internAuthService.logout();
    setStudent(null);
    onClose();
    navigate("/", { replace: true });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0A0F1F]/50 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-sm flex-col bg-white border-l border-[#E2E8F0] shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#EEF2F6]">
              <Logo size="sm" onClick={onClose} />
              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#0A0F1F] hover:bg-[#F5F7FB] cursor-pointer"
                aria-label="Close menu"
              >
                <HiXMark className="text-xl" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {/* Student Portal Quick Card */}
              <div className="mb-5 rounded-2xl border border-[#DCE5F5] bg-[#F4F7FF] p-3.5 space-y-2.5">
                {student ? (
                  <>
                    <Link
                      to="/internship-portal"
                      onClick={onClose}
                      className="flex items-center gap-2.5 rounded-xl p-1 -m-1 hover:bg-white/70 transition"
                      title="Open My Dashboard"
                    >
                      <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[#0052FF] text-white text-xs font-bold shrink-0">
                        {student.name.charAt(0).toUpperCase()}
                        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-[#F4F7FF]" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#0A0F1F] truncate">{student.name}</div>
                        <div className="text-[10.5px] text-[#64748B] truncate">{student.email}</div>
                      </div>
                    </Link>
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        to="/internship-portal"
                        onClick={onClose}
                        className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#0052FF] py-2 text-[11px] font-bold text-white"
                      >
                        <HiAcademicCap /> My Portal
                      </Link>
                      <button
                        onClick={handleStudentLogout}
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-red-200 bg-white py-2 text-[11px] font-bold text-red-600 cursor-pointer"
                      >
                        <HiArrowRightOnRectangle /> Logout
                      </button>
                    </div>
                  </>
                ) : (
                  <Link
                    to="/internship-portal"
                    onClick={onClose}
                    className="flex items-center justify-between text-xs font-bold text-[#0052FF]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <HiAcademicCap className="text-base" /> Student Portal / Login
                    </span>
                    <HiArrowRight />
                  </Link>
                )}
              </div>

              <div className="space-y-1">
                {primaryLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={onClose}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-[16px] font-semibold text-[#0A0F1F] hover:bg-[#F5F7FB] hover:text-[#0052FF] transition-colors font-['Space_Grotesk']"
                  >
                    <span>{link.label}</span>
                    <HiArrowRight className="text-sm text-[#94A3B8]" />
                  </Link>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-[#EEF2F6]">
                <p className="px-3 mb-2 text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#64748B]">
                  More
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {secondaryLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={onClose}
                      className="rounded-lg px-3 py-2 text-xs font-medium text-[#475569] hover:bg-[#F5F7FB] hover:text-[#0A0F1F]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#EEF2F6] p-6 space-y-3 bg-[#F8FAFC]">
              <button
                onClick={handleStartProject}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0052FF] py-3 text-sm font-semibold text-white hover:bg-[#0040CC] transition-colors cursor-pointer"
              >
                <span>Start a Project</span>
                <HiArrowRight className="text-sm" />
              </button>

              <a
                href="https://wa.me/916361702571?text=Hi%20NexoraLab%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20software%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white py-2.5 text-xs font-semibold text-[#0A0F1F] hover:border-[#16A34A] hover:text-[#16A34A] transition-colors"
              >
                <FaWhatsapp className="text-sm text-[#16A34A]" />
                <span>WhatsApp Our Team</span>
              </a>

              <div className="flex flex-col gap-1.5 pt-2 text-[11.5px] text-[#64748B]">
                <a href="tel:+916361702571" className="inline-flex items-center gap-2 hover:text-[#0A0F1F]">
                  <HiPhone className="text-[#0052FF]" />
                  <span>+91 63617 02571</span>
                </a>
                <a href="mailto:nexoralabtechnologies@gmail.com" className="inline-flex items-center gap-2 hover:text-[#0A0F1F]">
                  <HiEnvelope className="text-[#0052FF]" />
                  <span>nexoralabtechnologies@gmail.com</span>
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export default MobileDrawer;
