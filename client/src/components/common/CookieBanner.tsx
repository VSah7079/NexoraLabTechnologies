import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiXMark, HiShieldCheck, HiAdjustmentsHorizontal } from "react-icons/hi2";
import {
  getCookieConsent,
  saveCookieConsent,
  OPEN_COOKIE_MODAL_EVENT,
} from "@/utils/cookies";

const CookieBanner: React.FC = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(true);

  useEffect(() => {
    const existing = getCookieConsent();
    if (!existing) {
      const id = setTimeout(() => setShowBanner(true), 600);
      return () => clearTimeout(id);
    } else {
      setAnalytics(existing.analytics);
      setMarketing(existing.marketing);
    }
  }, []);

  useEffect(() => {
    const handleOpen = () => {
      const existing = getCookieConsent();
      if (existing) {
        setAnalytics(existing.analytics);
        setMarketing(existing.marketing);
      }
      setShowModal(true);
      setShowBanner(false);
    };
    window.addEventListener(OPEN_COOKIE_MODAL_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_COOKIE_MODAL_EVENT, handleOpen);
  }, []);

  const handleAcceptAll = () => {
    saveCookieConsent({ analytics: true, marketing: true });
    setAnalytics(true);
    setMarketing(true);
    setShowBanner(false);
    setShowModal(false);
  };

  const handleRejectOptional = () => {
    saveCookieConsent({ analytics: false, marketing: false });
    setAnalytics(false);
    setMarketing(false);
    setShowBanner(false);
    setShowModal(false);
  };

  const handleSaveCustom = () => {
    saveCookieConsent({ analytics, marketing });
    setShowBanner(false);
    setShowModal(false);
  };

  return (
    <>
      {/* Floating Light Studio Cookie Banner */}
      <AnimatePresence>
        {showBanner && !showModal && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-[9995]"
            role="dialog"
            aria-label="Cookie Consent"
          >
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white/95 backdrop-blur-xl shadow-[0_24px_56px_-20px_rgba(10,15,31,0.28)]">
              <div
                className="h-[2.5px] w-full"
                style={{
                  background:
                    "linear-gradient(90deg, #00B8FF 0%, #0052FF 48%, #5B2EFF 100%)",
                }}
              />
              <div className="p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF4FF] text-[#0052FF]">
                      <HiShieldCheck className="text-lg" />
                    </span>
                    <h3 className="text-sm font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                      Your Privacy &amp; Cookies
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-[#475569] leading-relaxed">
                  We use essential cookies to keep forms and security working,
                  plus optional analytics &amp; campaign cookies to improve
                  performance and ad relevance.{" "}
                  <Link
                    to="/privacy-policy"
                    className="font-semibold text-[#0052FF] hover:underline"
                  >
                    Privacy Policy
                  </Link>
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleAcceptAll}
                    className="flex-1 rounded-xl bg-[#0052FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0040CC] transition cursor-pointer whitespace-nowrap"
                  >
                    Accept All
                  </button>
                  <button
                    onClick={handleRejectOptional}
                    className="flex-1 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#0A0F1F] hover:bg-[#F1F5F9] transition cursor-pointer whitespace-nowrap"
                  >
                    Essential Only
                  </button>
                  <button
                    onClick={() => {
                      setShowBanner(false);
                      setShowModal(true);
                    }}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#E2E8F0] bg-[#F6F8FC] px-3 py-2 text-xs font-semibold text-[#475569] hover:text-[#0A0F1F] hover:border-[#CBD5E1] transition cursor-pointer"
                    aria-label="Customize cookies"
                  >
                    <HiAdjustmentsHorizontal className="text-sm" />
                    <span>Manage</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Preferences Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100001] flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="fixed inset-0 bg-[#0A0F1F]/55 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl"
            >
              <div
                className="h-[3px] w-full"
                style={{
                  background:
                    "linear-gradient(90deg, #00B8FF 0%, #0052FF 48%, #5B2EFF 100%)",
                }}
              />
              <button
                onClick={() => setShowModal(false)}
                aria-label="Close cookie preferences"
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0A0F1F] hover:bg-[#F1F5F9] cursor-pointer"
              >
                <HiXMark className="text-lg" />
              </button>

              <div className="p-6 sm:p-7 space-y-5">
                <div className="pr-8 space-y-1">
                  <span className="nx-eyebrow">Cookie Preferences</span>
                  <h2 className="text-2xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                    Manage your privacy choices
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Control which cookies NexoraLab can set in your browser.
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Necessary */}
                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#F6F8FC] p-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-bold text-[#0A0F1F]">
                        Strictly Necessary
                      </p>
                      <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                        Stores consent choice (<code>nx_cookie_consent</code>),
                        security tokens, and protects form submissions.
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[10px] font-mono font-semibold text-emerald-700">
                      Always On
                    </span>
                  </div>

                  {/* Analytics */}
                  <label className="rounded-2xl border border-[#E2E8F0] bg-white p-4 flex items-start justify-between gap-4 cursor-pointer hover:border-[#CBD5E1] transition">
                    <div>
                      <p className="text-sm font-bold text-[#0A0F1F]">
                        Analytics &amp; Visitors
                      </p>
                      <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                        Helps us understand page views, region trends, and site
                        speed (<code>nx_vid</code>). No personal identity stored.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={analytics}
                      onChange={(e) => setAnalytics(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#0052FF] cursor-pointer"
                    />
                  </label>

                  {/* Marketing */}
                  <label className="rounded-2xl border border-[#E2E8F0] bg-white p-4 flex items-start justify-between gap-4 cursor-pointer hover:border-[#CBD5E1] transition">
                    <div>
                      <p className="text-sm font-bold text-[#0A0F1F]">
                        Marketing &amp; Ad Attribution
                      </p>
                      <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                        Saves campaign tags (<code>nx_utm_*</code>) so we can
                        measure which Google or Meta Ads bring inquiries.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={marketing}
                      onChange={(e) => setMarketing(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#0052FF] cursor-pointer"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-[#EEF2F6]">
                  <button
                    onClick={handleRejectOptional}
                    className="rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-semibold text-[#334155] hover:bg-[#F1F5F9] cursor-pointer"
                  >
                    Essential Only
                  </button>
                  <button
                    onClick={handleSaveCustom}
                    className="rounded-xl bg-[#0A0F1F] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1A2542] cursor-pointer"
                  >
                    Save Preferences
                  </button>
                  <button
                    onClick={handleAcceptAll}
                    className="rounded-xl bg-[#0052FF] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0040CC] cursor-pointer"
                  >
                    Accept All
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CookieBanner;
