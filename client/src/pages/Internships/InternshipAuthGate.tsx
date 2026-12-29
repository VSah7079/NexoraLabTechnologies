import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  HiAcademicCap,
  HiArrowLeft,
  HiArrowRight,
  HiCheckBadge,
  HiDocumentCheck,
  HiEnvelope,
  HiLockClosed,
  HiPhone,
  HiUser,
  HiShieldCheck,
  HiEye,
  HiEyeSlash,
} from "react-icons/hi2";
import { internAuthService, type InternStudent } from "@/services/internAuth.service";

interface InternshipAuthGateProps {
  selectedRole?: string;
  defaultMode?: "register" | "login";
  heading?: string;
  subheading?: string;
  onSuccess: (student: InternStudent) => void;
}

const InternshipAuthGate: React.FC<InternshipAuthGateProps> = ({
  selectedRole,
  defaultMode = "register",
  heading = "Student Registration & Login",
  subheading = "Create a quick free account with Email OTP verification to apply for your unpaid remote internship, download your signed Offer Letter, submit projects, and claim your Certificate.",
  onSuccess,
}) => {
  const [mode, setMode] = useState<"register" | "login" | "otp" | "forgot" | "reset">(defaultMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpEmail, setOtpEmail] = useState("");
  const [infoMsg, setInfoMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfoMsg("");

    if (mode === "register") {
      if (name.trim().length < 2) return setError("Please enter your full name.");
      if (phone.replace(/\D/g, "").length < 10)
        return setError("Please enter a valid 10-digit phone / WhatsApp number.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      return setError("Please enter a valid email address.");
    if (password.length < 6)
      return setError("Password must be at least 6 characters.");

    setLoading(true);
    try {
      const res =
        mode === "register"
          ? await internAuthService.register({
              name: name.trim(),
              email: email.trim().toLowerCase(),
              phone: phone.trim(),
              password,
            })
          : await internAuthService.login({
              email: email.trim().toLowerCase(),
              password,
            });

      if (res.requiresOtp) {
        setOtpEmail(res.email || email.trim().toLowerCase());
        setOtp("");
        setInfoMsg(res.message || `We sent a 6-digit OTP to ${email.trim().toLowerCase()}.`);
        setCooldown(45);
        setMode("otp");
        return;
      }

      if (res.student) {
        onSuccess(res.student);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const cleanOtp = otp.replace(/\D/g, "");
    if (cleanOtp.length !== 6) {
      return setError("Please enter the complete 6-digit OTP.");
    }
    setLoading(true);
    try {
      const res = await internAuthService.verifyOtp({ email: otpEmail, otp: cleanOtp });
      onSuccess(res.student);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Invalid or expired OTP.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (cooldown > 0 || resending) return;
    setError("");
    setInfoMsg("");
    setSuccessMsg("");
    setResending(true);
    try {
      const res =
        mode === "reset"
          ? await internAuthService.forgotPassword(otpEmail)
          : await internAuthService.resendOtp(otpEmail);
      setInfoMsg(res.message);
      setCooldown(45);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not resend OTP.");
    } finally {
      setResending(false);
    }
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfoMsg("");
    setSuccessMsg("");
    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return setError("Please enter your registered email address.");
    }
    setLoading(true);
    try {
      const res = await internAuthService.forgotPassword(cleanEmail);
      setOtpEmail(res.email || cleanEmail);
      setOtp("");
      setNewPassword("");
      setConfirmPassword("");
      setInfoMsg(res.message);
      setCooldown(45);
      setMode("reset");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not send password reset OTP.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const cleanOtp = otp.replace(/\D/g, "");
    if (cleanOtp.length !== 6) {
      return setError("Please enter the complete 6-digit reset OTP.");
    }
    if (newPassword.length < 6) {
      return setError("New password must be at least 6 characters.");
    }
    if (newPassword !== confirmPassword) {
      return setError("Passwords do not match. Please re-enter carefully.");
    }
    setLoading(true);
    try {
      const res = await internAuthService.resetPassword({
        email: otpEmail,
        otp: cleanOtp,
        newPassword,
      });
      setEmail(otpEmail);
      setPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setOtp("");
      setInfoMsg("");
      setSuccessMsg(res.message || "Password reset successful! Please log in with your new password.");
      setMode("login");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to reset password.");
    } finally {
      setLoading(false);
    }
  };

  const inputCls =
    "w-full rounded-xl border border-[#CBD5E1] bg-white pl-10 pr-4 py-3 text-sm text-[#0A0F1F] placeholder:text-[#94A3B8] outline-none transition focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/15";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-[#DCE5F5] bg-white shadow-[0_24px_60px_-28px_rgba(10,15,31,0.18)]"
    >
      {/* Left Brand Info Panel */}
      <div
        className="lg:col-span-5 p-7 sm:p-9 text-white flex flex-col justify-between gap-8"
        style={{
          background: "linear-gradient(155deg, #0A1B4D 0%, #0052FF 58%, #5B2EFF 100%)",
        }}
      >
        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10.5px] font-mono font-semibold uppercase tracking-[0.14em] text-[#FDE68A]">
            <HiAcademicCap className="text-sm" />
            <span>NexoraLab Student Portal</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold leading-tight font-['Space_Grotesk']">
            {mode === "otp"
              ? "Verify Your Email"
              : mode === "forgot"
              ? "Forgot Password?"
              : mode === "reset"
              ? "Create New Password"
              : heading}
          </h2>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
            {mode === "otp"
              ? `We emailed a secure 6-digit verification code to ${otpEmail}. Enter it to activate your account and open the internship application form.`
              : mode === "forgot"
              ? "No worries! Enter your registered student email and we'll send a 6-digit OTP to reset your password securely."
              : mode === "reset"
              ? `Enter the 6-digit OTP sent to ${otpEmail} and choose a new password for your student account.`
              : subheading}
          </p>

          {selectedRole && (
            <div className="rounded-xl bg-white/12 border border-white/20 px-4 py-2.5 text-xs">
              <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#FDE68A]">
                Selected Internship Role
              </div>
              <div className="font-bold text-white mt-0.5">{selectedRole}</div>
            </div>
          )}
        </div>

        <ul className="space-y-3 text-xs text-white/90">
          <li className="flex items-center gap-2.5">
            <HiShieldCheck className="text-[#FDE68A] text-base shrink-0" />
            <span>Verified Email OTP protected student account</span>
          </li>
          <li className="flex items-center gap-2.5">
            <HiDocumentCheck className="text-[#FDE68A] text-base shrink-0" />
            <span>Track status &amp; download Offer Letter PDF</span>
          </li>
          <li className="flex items-center gap-2.5">
            <HiCheckBadge className="text-[#FDE68A] text-base shrink-0" />
            <span>Submit project &amp; claim Completion Certificate</span>
          </li>
        </ul>
      </div>

      {/* Right Auth / OTP Form */}
      <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-center">
        {mode === "otp" ? (
          <form onSubmit={handleVerifyOtp} className="space-y-5" noValidate>
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setError("");
                setInfoMsg("");
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#0A0F1F] cursor-pointer"
            >
              <HiArrowLeft /> Change email or details
            </button>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                Enter 6-Digit Email OTP
              </h3>
              <p className="text-xs text-[#64748B]">
                Sent to <strong className="text-[#0A0F1F]">{otpEmail}</strong> (also check Spam /
                Promotions folder).
              </p>
            </div>

            {infoMsg && (
              <p className="rounded-xl bg-[#EEF4FF] border border-[#D8E4FA] px-3.5 py-2.5 text-xs font-semibold text-[#0052FF]">
                {infoMsg}
              </p>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#0A0F1F] mb-2">
                Verification Code (OTP) *
              </label>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="• • • • • •"
                className="w-full rounded-2xl border-2 border-[#CBD5E1] bg-[#F8FAFC] px-4 py-4 text-center font-mono text-2xl font-extrabold tracking-[0.55em] text-[#0A1B4D] placeholder:text-[#CBD5E1] outline-none transition focus:border-[#0052FF] focus:bg-white focus:ring-4 focus:ring-[#0052FF]/15"
              />
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="nx-btn-primary w-full py-3.5 text-sm font-bold disabled:opacity-60"
            >
              <span>{loading ? "Verifying OTP..." : "Verify OTP & Continue"}</span>
              <HiArrowRight className="text-sm" />
            </button>

            <div className="flex items-center justify-between text-xs text-[#64748B] pt-1">
              <span>Didn&apos;t receive the code?</span>
              <button
                type="button"
                disabled={cooldown > 0 || resending}
                onClick={handleResendOtp}
                className="font-bold text-[#0052FF] hover:underline disabled:text-[#94A3B8] disabled:no-underline cursor-pointer disabled:cursor-not-allowed"
              >
                {resending
                  ? "Sending..."
                  : cooldown > 0
                  ? `Resend OTP in ${cooldown}s`
                  : "Resend OTP"}
              </button>
            </div>
          </form>
        ) : mode === "forgot" ? (
          <form onSubmit={handleForgotSubmit} className="space-y-5" noValidate>
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
                setInfoMsg("");
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#0A0F1F] cursor-pointer"
            >
              <HiArrowLeft /> Back to Login
            </button>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                Reset Your Password
              </h3>
              <p className="text-xs text-[#64748B]">
                Enter the email address you used to register. We&apos;ll email you a 6-digit OTP to
                reset your password.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                Registered Email Address *
              </label>
              <div className="relative">
                <HiEnvelope className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className={inputCls}
                  autoFocus
                />
              </div>
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="nx-btn-primary w-full py-3.5 text-sm font-bold disabled:opacity-60"
            >
              <span>{loading ? "Sending Reset OTP..." : "Send Reset OTP"}</span>
              <HiArrowRight className="text-sm" />
            </button>
          </form>
        ) : mode === "reset" ? (
          <form onSubmit={handleResetSubmit} className="space-y-4" noValidate>
            <button
              type="button"
              onClick={() => {
                setMode("forgot");
                setError("");
                setInfoMsg("");
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#0A0F1F] cursor-pointer"
            >
              <HiArrowLeft /> Change email
            </button>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                Enter OTP &amp; New Password
              </h3>
              <p className="text-xs text-[#64748B]">
                OTP sent to <strong className="text-[#0A0F1F]">{otpEmail}</strong> (check Spam /
                Promotions too).
              </p>
            </div>

            {infoMsg && (
              <p className="rounded-xl bg-[#EEF4FF] border border-[#D8E4FA] px-3.5 py-2.5 text-xs font-semibold text-[#0052FF]">
                {infoMsg}
              </p>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                6-Digit Reset OTP *
              </label>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="• • • • • •"
                className="w-full rounded-2xl border-2 border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-center font-mono text-xl font-extrabold tracking-[0.5em] text-[#0A1B4D] placeholder:text-[#CBD5E1] outline-none transition focus:border-[#0052FF] focus:bg-white focus:ring-4 focus:ring-[#0052FF]/15"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                New Password *
              </label>
              <div className="relative">
                <HiLockClosed className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password (min 6 chars)"
                  className={`${inputCls} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0A0F1F] cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <HiEyeSlash /> : <HiEye />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                Confirm New Password *
              </label>
              <div className="relative">
                <HiLockClosed className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className={inputCls}
                />
              </div>
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="nx-btn-primary w-full py-3.5 text-sm font-bold disabled:opacity-60"
            >
              <span>{loading ? "Resetting Password..." : "Reset Password & Login"}</span>
              <HiArrowRight className="text-sm" />
            </button>

            <div className="flex items-center justify-between text-xs text-[#64748B] pt-1">
              <span>Didn&apos;t receive the OTP?</span>
              <button
                type="button"
                disabled={cooldown > 0 || resending}
                onClick={handleResendOtp}
                className="font-bold text-[#0052FF] hover:underline disabled:text-[#94A3B8] disabled:no-underline cursor-pointer disabled:cursor-not-allowed"
              >
                {resending
                  ? "Sending..."
                  : cooldown > 0
                  ? `Resend OTP in ${cooldown}s`
                  : "Resend OTP"}
              </button>
            </div>
          </form>
        ) : (
          <>
            {/* Toggle Tabs */}
            <div className="grid grid-cols-2 rounded-xl bg-[#F1F5F9] p-1 mb-6">
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setError("");
                }}
                className={`rounded-lg py-2.5 text-xs font-bold transition cursor-pointer ${
                  mode === "register"
                    ? "bg-white text-[#0052FF] shadow-sm"
                    : "text-[#64748B] hover:text-[#0A0F1F]"
                }`}
              >
                New Student Register
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError("");
                }}
                className={`rounded-lg py-2.5 text-xs font-bold transition cursor-pointer ${
                  mode === "login"
                    ? "bg-white text-[#0052FF] shadow-sm"
                    : "text-[#64748B] hover:text-[#0A0F1F]"
                }`}
              >
                Already Registered? Login
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4" noValidate>
              {mode === "register" && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                      Full Name *
                    </label>
                    <div className="relative">
                      <HiUser className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Rahul Kumar"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <div className="relative">
                      <HiPhone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className={inputCls}
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                  Email Address *
                </label>
                <div className="relative">
                  <HiEnvelope className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-[#0A0F1F]">
                    Password *
                  </label>
                  {mode === "login" && (
                    <button
                      type="button"
                      onClick={() => {
                        setError("");
                        setSuccessMsg("");
                        setMode("forgot");
                      }}
                      className="text-[11.5px] font-semibold text-[#0052FF] hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <HiLockClosed className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={
                      mode === "register" ? "Create password (min 6 chars)" : "Enter your password"
                    }
                    className={`${inputCls} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0A0F1F] cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <HiEyeSlash /> : <HiEye />}
                  </button>
                </div>
              </div>

              {successMsg && (
                <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-semibold text-emerald-700">
                  {successMsg}
                </p>
              )}

              {error && (
                <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="nx-btn-primary w-full py-3.5 text-sm font-bold disabled:opacity-60"
              >
                <span>
                  {loading
                    ? mode === "register"
                      ? "Sending OTP..."
                      : "Logging in..."
                    : mode === "register"
                    ? "Send OTP & Register"
                    : "Login & Continue"}
                </span>
                <HiArrowRight className="text-sm" />
              </button>

              <p className="text-center text-[11.5px] text-[#64748B] pt-1">
                {mode === "register"
                  ? "A 6-digit OTP will be emailed to verify your account before opening the form."
                  : "Don't have an account yet? Click \"New Student Register\" above."}
              </p>
            </form>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default InternshipAuthGate;
