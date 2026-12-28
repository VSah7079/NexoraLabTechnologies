import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiLockClosed,
  HiShieldCheck,
  HiArrowRight,
  HiKey,
  HiEye,
  HiEyeSlash,
  HiUser,
  HiGlobeAlt,
} from "react-icons/hi2";
import { adminService } from "@/services/admin.service";
import SEO from "@/components/common/SEO";
import Logo from "@/layouts/Navbar/Logo";

const AdminLogin: React.FC = () => {
  const [loginMode, setLoginMode] = useState<"credentials" | "passkey">("credentials");
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [passkey, setPasskey] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (loginMode === "credentials") {
      if (!adminId.trim() || !password.trim()) {
        setError("Please enter both Admin Username/Email and Password.");
        return;
      }
    } else if (!passkey.trim()) {
      setError("Please enter your Master Passkey or Security PIN.");
      return;
    }

    setLoading(true);
    try {
      if (loginMode === "credentials") {
        await adminService.login({ id: adminId.trim(), password: password.trim() });
      } else {
        await adminService.login({ passkey: passkey.trim(), pin: passkey.trim() });
      }
      navigate("/admin", { replace: true });
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Invalid credentials or backend server unreachable."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Admin Login | NexoraLab Technologies"
        description="Authorized administrator sign-in."
        robots="noindex, nofollow"
      />

      <div className="min-h-screen bg-[#F6F8FC] flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 nx-grid-light opacity-75"
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 35%, #000 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 35%, #000 35%, transparent 100%)",
          }}
        />
        <div
          className="nx-aurora-orb -top-36 -right-24 h-[460px] w-[460px] opacity-[0.16]"
          style={{
            background:
              "radial-gradient(circle, #00B8FF 0%, #0052FF 48%, transparent 74%)",
          }}
        />
        <div
          className="nx-aurora-orb -bottom-32 -left-24 h-[400px] w-[400px] opacity-[0.12]"
          style={{
            background:
              "radial-gradient(circle, #5B2EFF 0%, #0052FF 50%, transparent 74%)",
            animationDelay: "-5s",
          }}
        />

        <div className="absolute top-5 left-5 z-20">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#334155] shadow-sm hover:border-[#0052FF] hover:text-[#0052FF] transition"
          >
            <HiGlobeAlt className="text-[#0052FF] text-sm" />
            <span>Back to Website</span>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-md"
        >
          <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-[0_28px_70px_-24px_rgba(10,15,31,0.16)]">
            <div
              className="h-[3px] w-full"
              style={{
                background:
                  "linear-gradient(90deg, #00B8FF 0%, #0052FF 48%, #5B2EFF 100%)",
              }}
            />

            <div className="p-7 sm:p-9 space-y-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <Logo variant="light" size="lg" />
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E4FA] bg-[#EEF4FF] px-3 py-0.5 text-[10.5px] font-mono font-semibold uppercase tracking-[0.1em] text-[#0052FF]">
                    <HiShieldCheck className="text-xs" />
                    Admin Console
                  </span>
                  <h1 className="text-2xl font-bold text-[#0A0F1F] tracking-[-0.03em] font-['Space_Grotesk']">
                    Sign in to Command Center
                  </h1>
                  <p className="text-xs text-[#64748B]">
                    Manage leads, quotes, CMS content, and SEO settings.
                  </p>
                </div>
              </div>

              {/* Mode Switcher */}
              <div className="grid grid-cols-2 gap-1 rounded-xl border border-[#E2E8F0] bg-[#F6F8FC] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setLoginMode("credentials");
                    setError("");
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                    loginMode === "credentials"
                      ? "bg-[#0052FF] text-white shadow-sm"
                      : "text-[#475569] hover:text-[#0A0F1F]"
                  }`}
                >
                  <HiUser className="text-sm" />
                  <span>ID &amp; Password</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLoginMode("passkey");
                    setError("");
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                    loginMode === "passkey"
                      ? "bg-[#0052FF] text-white shadow-sm"
                      : "text-[#475569] hover:text-[#0A0F1F]"
                  }`}
                >
                  <HiKey className="text-sm" />
                  <span>Passkey / PIN</span>
                </button>
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {error}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                {loginMode === "credentials" ? (
                  <>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#0A0F1F]">
                        Username or Email
                      </label>
                      <div className="relative">
                        <HiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={16} />
                        <input
                          type="text"
                          value={adminId}
                          onChange={(e) => setAdminId(e.target.value)}
                          placeholder="admin"
                          autoComplete="username"
                          required
                          className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] pl-10 pr-4 py-3 text-sm text-[#0A0F1F] placeholder-[#94A3B8] outline-none transition focus:border-[#0052FF] focus:bg-white focus:ring-2 focus:ring-[#0052FF]/15"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#0A0F1F]">
                        Password
                      </label>
                      <div className="relative">
                        <HiLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={16} />
                        <input
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Enter password"
                          autoComplete="current-password"
                          required
                          className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] pl-10 pr-11 py-3 text-sm text-[#0A0F1F] placeholder-[#94A3B8] outline-none transition focus:border-[#0052FF] focus:bg-white focus:ring-2 focus:ring-[#0052FF]/15"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          aria-label="Toggle password visibility"
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0A0F1F] cursor-pointer"
                        >
                          {showPassword ? <HiEyeSlash size={17} /> : <HiEye size={17} />}
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#0A0F1F]">
                      Master Passkey or Security PIN
                    </label>
                    <div className="relative">
                      <HiKey className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={16} />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={passkey}
                        onChange={(e) => setPasskey(e.target.value)}
                        placeholder="Enter passkey or PIN"
                        required
                        className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] pl-10 pr-11 py-3 text-sm text-[#0A0F1F] placeholder-[#94A3B8] font-mono outline-none transition focus:border-[#0052FF] focus:bg-white focus:ring-2 focus:ring-[#0052FF]/15"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label="Toggle passkey visibility"
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0A0F1F] cursor-pointer"
                      >
                        {showPassword ? <HiEyeSlash size={17} /> : <HiEye size={17} />}
                      </button>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="nx-btn-primary w-full py-3.5 text-sm disabled:opacity-60"
                >
                  {loading ? (
                    <span>Verifying...</span>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <HiArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          <p className="mt-5 text-center text-[11px] font-mono text-[#64748B]">
            JWT-authenticated • Role-restricted access
          </p>
        </motion.div>
      </div>
    </>
  );
};

export default AdminLogin;
