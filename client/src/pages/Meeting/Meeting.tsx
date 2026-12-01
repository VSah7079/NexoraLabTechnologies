import { useState } from "react";
import { motion } from "framer-motion";
import {
  HiCalendar,
  HiClock,
  HiUser,
  HiEnvelope,
  HiPhone,
  HiChatBubbleLeftRight,
  HiCheckCircle,
  HiXCircle,
  HiSparkles,
  HiShieldCheck,
  HiVideoCamera,
  HiPhoneArrowUpRight,
  HiCpuChip,
  HiDevicePhoneMobile,
  HiCloud,
  HiUserGroup,
  HiMapPin,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";
import SEO from "@/components/common/SEO";
import { formsService } from "@/services/forms.service";


const Meeting = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    date: "",
    time: "",
    topic: "web-saas",
    meetingType: "video",
    message: "",
    _hp: "", // Anti-spam bot honeypot
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const consultationTopics = [
    { id: "web-saas", label: "Custom Web & Enterprise SaaS", icon: HiCpuChip },
    { id: "mobile", label: "Mobile App (Flutter / React Native)", icon: HiDevicePhoneMobile },
    { id: "ai-ats", label: "AI Suite & Smart ATS Integration", icon: HiSparkles },
    { id: "cloud-devops", label: "Cloud Microservices & AWS DevOps", icon: HiCloud },
    { id: "team-pods", label: "Dedicated Developer Pods", icon: HiUserGroup },
  ];

  const meetingTypes = [
    { id: "video", label: "Google Meet / Zoom", icon: HiVideoCamera, description: "Screen-share architecture diagram" },
    { id: "whatsapp", label: "WhatsApp Audio / Video", icon: FaWhatsapp, description: "Instant mobile session" },
    { id: "phone", label: "Direct Phone Call", icon: HiPhoneArrowUpRight, description: "High-level scoping briefing" },
  ];

  const timeSlots = [
    { slot: "10:00 AM", period: "Morning" },
    { slot: "11:30 AM", period: "Morning" },
    { slot: "02:00 PM", period: "Afternoon" },
    { slot: "03:30 PM", period: "Afternoon" },
    { slot: "05:00 PM", period: "Evening" },
    { slot: "06:30 PM", period: "Evening" },
    { slot: "08:00 PM", period: "Night / US Overlap" },
  ];

  const validate = () => {
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();

    if (!trimmedName || trimmedName.length < 2) {
      setError("Please enter your full name (minimum 2 characters).");
      return false;
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
      setError("Please enter a valid business email address.");
      return false;
    }
    const phoneDigits = trimmedPhone.replace(/\D/g, "");
    if (!phoneDigits || phoneDigits.length < 7 || phoneDigits.length > 15) {
      setError("Please enter a valid phone number (7-15 digits).");
      return false;
    }
    if (!formData.date || !formData.time) {
      setError("Please select your preferred meeting date and time slot.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      await formsService.submitMeeting({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        countryCode: "+91",
        company: formData.company.trim(),
        meetingDate: formData.date,
        meetingTimeSlot: formData.time,
        meetingTopic: formData.topic,
        meetingAgenda: formData.message.trim() || "No agenda provided",
        _hp: formData._hp,
      });

      setIsSubmitting(false);
      setIsSubmitted(true);

      const topicLabel = consultationTopics.find((t) => t.id === formData.topic)?.label || formData.topic;
      const typeLabel = meetingTypes.find((m) => m.id === formData.meetingType)?.label || formData.meetingType;

      const whatsappMessage = `Hi NexoraLab Technologies,%0A%0AI would like to schedule an Engineering Consultation:%0A%0A👤 *Name:* ${formData.name.trim()}%0A🏢 *Company:* ${formData.company.trim() || "N/A"}%0A📧 *Email:* ${formData.email.trim()}%0A📱 *Phone:* ${formData.phone.trim()}%0A🎯 *Topic:* ${topicLabel}%0A📹 *Channel:* ${typeLabel}%0A📅 *Preferred Date:* ${formData.date}%0A⏰ *Time Slot:* ${formData.time} (IST)%0A💬 *Scope Details:* ${formData.message.trim() || "None provided"}%0A%0APlease confirm my calendar invite.`;

      window.open(`https://wa.me/917079884369?text=${whatsappMessage}`, "_blank");
    } catch {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-36 sm:pt-40 md:pt-44 pb-20 px-4">
        <SEO
          title="Consultation Booked | NexoraLab Technologies"
          description="Your technical discovery consultation has been confirmed with NexoraLab Technologies."
        />
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-8 sm:p-12 rounded-2xl border border-white/[0.1] bg-[#0a0f1d]/90 backdrop-blur-2xl shadow-2xl space-y-5"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
              <HiCheckCircle className="text-4xl" />
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold text-white font-['Outfit']">
              Consultation Scheduled!
            </h2>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-normal">
              Thank you, <strong className="text-white">{formData.name}</strong>. Your session for{" "}
              <span className="text-[#00D2FF] font-semibold">{formData.date}</span> at{" "}
              <span className="text-[#00D2FF] font-semibold">{formData.time} IST</span> has been received.
            </p>

            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 text-xs text-slate-300 text-left space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400">Channel:</span>
                <span className="font-semibold text-white capitalize">{formData.meetingType}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400">Direct Hotline:</span>
                <a href="tel:+917079884369" className="font-semibold text-[#00D2FF] hover:underline">
                  +91 70798 84369
                </a>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400">Email:</span>
                <span className="font-semibold text-white break-all">nexoralabtechnologies@gmail.com</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setIsSubmitted(false)}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00A3FF] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(0,102,255,0.45)] transition hover:brightness-110 cursor-pointer"
              >
                <span>Book Another Session</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pt-36 sm:pt-40 md:pt-44 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <SEO
        title="Book a Technical Consultation | NexoraLab Technologies"
        description="Schedule a free 30-minute technical architecture, scoping, and feasibility review with senior solutions architects at NexoraLab Technologies in Siwan, Bihar, India."
        keywords={[
          "schedule tech consultation",
          "book software discovery call",
          "NexoraLab meeting booking",
          "software architecture consulting Siwan",
          "hire developers consultation",
        ]}
        canonical="https://nexoralabtechnologies.in/meeting"
      />

      {/* Subtle top spotlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[380px] rounded-full bg-[#0066FF]/[0.08] blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-[1360px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF] mb-4">
            <HiCalendar className="text-xs" />
            <span>Free 30-Minute Discovery Session</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.1] tracking-[-0.03em] font-['Outfit']">
            Book an engineering{" "}
            <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
              consultation
            </span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-400 font-normal leading-relaxed">
            Pick a slot for an architecture review, technical scoping, and milestone estimation with our senior engineering team.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs font-mono text-slate-300">
            <span className="flex items-center gap-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] px-3 py-1.5">
              <HiShieldCheck className="text-[#00D2FF]" /> 100% Free &amp; Under NDA
            </span>
            <span className="flex items-center gap-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] px-3 py-1.5">
              <HiClock className="text-[#00D2FF]" /> 30-Minute Agenda
            </span>
            <span className="flex items-center gap-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] px-3 py-1.5">
              <HiSparkles className="text-[#00D2FF]" /> Architecture Blueprint
            </span>
          </div>
        </motion.div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form (8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="lg:col-span-8 rounded-2xl border border-white/[0.09] bg-[#0a0f1d]/90 backdrop-blur-2xl shadow-[0_24px_60px_-16px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.05)] p-6 sm:p-9"
          >
            <form onSubmit={handleSubmit} className="space-y-7">
              <input
                type="text"
                name="_hp"
                value={formData._hp}
                onChange={handleChange}
                style={{ display: "none", position: "absolute", left: "-9999px" }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {/* Step 1: Project Topic */}
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[#050814] font-mono text-xs font-bold">
                    1
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold text-white font-['Outfit']">
                    Primary Project Focus
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {consultationTopics.map((topic) => {
                    const TopicIcon = topic.icon;
                    const isSelected = formData.topic === topic.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, topic: topic.id })}
                        className={`flex items-center gap-2.5 rounded-xl border p-3.5 text-left transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "border-[#00D2FF]/60 bg-[#0d1830] text-white"
                            : "border-white/[0.08] bg-white/[0.02] text-slate-400 hover:border-white/[0.16] hover:text-white"
                        }`}
                      >
                        <TopicIcon
                          className={`text-base shrink-0 ${
                            isSelected ? "text-[#00D2FF]" : "text-slate-500"
                          }`}
                        />
                        <span className="text-xs font-medium leading-tight">{topic.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Contact Details */}
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[#050814] font-mono text-xs font-bold">
                    2
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold text-white font-['Outfit']">
                    Contact Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Rachel Adams"
                      className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-xs sm:text-sm text-white focus:border-[#00D2FF]/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Apex HealthTech Inc"
                      className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-xs sm:text-sm text-white focus:border-[#00D2FF]/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="rachel@domain.com"
                      className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-xs sm:text-sm text-white focus:border-[#00D2FF]/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Phone Number / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 70798 84369"
                      className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-xs sm:text-sm text-white focus:border-[#00D2FF]/60 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Step 3: Preferred Channel */}
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[#050814] font-mono text-xs font-bold">
                    3
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold text-white font-['Outfit']">
                    Preferred Communication Medium
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {meetingTypes.map((type) => {
                    const TypeIcon = type.icon;
                    const isSelected = formData.meetingType === type.id;
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, meetingType: type.id })}
                        className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "border-[#00D2FF]/60 bg-[#0d1830]"
                            : "border-white/[0.08] bg-white/[0.02] hover:border-white/[0.16]"
                        }`}
                      >
                        <TypeIcon
                          className={`text-xl mb-1.5 ${
                            isSelected ? "text-[#00D2FF]" : "text-slate-400"
                          }`}
                        />
                        <span className="text-xs font-semibold text-white leading-tight">
                          {type.label}
                        </span>
                        <span className="text-[10px] text-slate-500 mt-1">
                          {type.description}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Date & Time */}
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[#050814] font-mono text-xs font-bold">
                    4
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold text-white font-['Outfit']">
                    Select Date &amp; Time Window (IST)
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3.5">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full rounded-xl border border-white/[0.1] bg-[#0d1426] px-4 py-2.5 text-xs sm:text-sm text-white focus:border-[#00D2FF]/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Select Slot *
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-white/[0.1] bg-[#0d1426] px-4 py-2.5 text-xs sm:text-sm text-white focus:border-[#00D2FF]/60 focus:outline-none cursor-pointer"
                    >
                      <option value="">Choose a time slot</option>
                      {timeSlots.map((ts) => (
                        <option key={ts.slot} value={ts.slot} className="bg-[#0a0f1d] text-white">
                          {ts.slot} ({ts.period})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Quick Slot Grid */}
                <div className="flex flex-wrap gap-2">
                  {timeSlots.map((ts) => (
                    <button
                      key={ts.slot}
                      type="button"
                      onClick={() => setFormData({ ...formData, time: ts.slot })}
                      className={`rounded-lg px-3 py-1.5 text-xs font-mono transition cursor-pointer ${
                        formData.time === ts.slot
                          ? "bg-white text-[#050814] font-semibold"
                          : "border border-white/[0.08] bg-white/[0.02] text-slate-400 hover:border-white/[0.18] hover:text-white"
                      }`}
                    >
                      {ts.slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 5: Project Scope */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Project Background or Technical Questions (Optional)
                </label>
                <textarea
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share a high-level summary of your requirements, current tech stack, or deadlines..."
                  className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-xs sm:text-sm text-white focus:border-[#00D2FF]/60 focus:outline-none resize-none font-normal"
                />
              </div>

              {/* Error Box */}
              {error && (
                <div className="flex items-center gap-2 text-rose-300 bg-rose-500/10 border border-rose-500/25 rounded-xl p-3.5 text-xs">
                  <HiXCircle className="text-base shrink-0 text-rose-400" />
                  <span>{error}</span>
                </div>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00A3FF] py-3.5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(0,102,255,0.5)] transition hover:brightness-110 active:scale-[0.99] disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    <span>Confirming Session Slot...</span>
                  </>
                ) : (
                  <>
                    <HiCalendar className="text-base" />
                    <span>Confirm 30-Min Engineering Consultation</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Right Host & Trust Sidebar (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
            className="lg:col-span-4 space-y-5"
          >
            {/* Host Card */}
            <div className="rounded-2xl border border-white/[0.09] bg-[#0a0f1d]/90 p-6 sm:p-7 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <div className="flex items-center gap-3.5 pb-5 border-b border-white/[0.07]">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#00D2FF]">
                  <HiUser className="text-xl" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white font-['Outfit']">
                    Solutions Architecture Team
                  </h4>
                  <p className="text-xs text-[#00D2FF] font-mono">
                    NexoraLab Technologies HQ
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-xs text-slate-300 font-normal">
                <div className="flex items-start gap-2.5">
                  <HiCheckCircle className="text-[#00D2FF] text-base shrink-0 mt-0.5" />
                  <span>Direct session with senior architects, not sales reps</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <HiCheckCircle className="text-[#00D2FF] text-base shrink-0 mt-0.5" />
                  <span>Live feedback on stack selection &amp; scalability</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <HiCheckCircle className="text-[#00D2FF] text-base shrink-0 mt-0.5" />
                  <span>Estimated timeline &amp; transparent milestone budgets</span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.07]">
                <p className="text-[11px] text-slate-400">
                  Prefer instant messaging without scheduling?
                </p>
                <a
                  href="https://wa.me/917079884369?text=Hi%20NexoraLab%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20technical%20project%20immediately."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 w-full inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.08] py-2.5 text-xs font-semibold text-emerald-400 hover:bg-emerald-500/[0.15] transition"
                >
                  <FaWhatsapp className="text-base" />
                  <span>WhatsApp Direct Discussion</span>
                </a>
              </div>
            </div>

            {/* Direct Contact Card */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/85 p-6 backdrop-blur-xl">
              <h4 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF] mb-3.5">
                Headquarters Details
              </h4>
              <div className="space-y-2.5 text-xs text-slate-300">
                <p className="flex items-center gap-2">
                  <HiMapPin className="text-[#00D2FF] shrink-0" />
                  <span>Siwan, Bihar 841226, India</span>
                </p>
                <p className="flex items-center gap-2">
                  <HiPhone className="text-[#00D2FF] shrink-0" />
                  <a href="tel:+917079884369" className="text-white hover:text-[#00D2FF] transition">
                    +91 70798 84369
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <HiEnvelope className="text-[#00D2FF] shrink-0" />
                  <a
                    href="mailto:nexoralabtechnologies@gmail.com"
                    className="text-white hover:text-[#00D2FF] transition break-all"
                  >
                    nexoralabtechnologies@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Meeting;
