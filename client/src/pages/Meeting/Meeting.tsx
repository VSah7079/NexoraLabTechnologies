import React, { useState } from "react";
import { HiCalendar, HiClock, HiCheckCircle, HiVideoCamera, HiArrowRight } from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { formsService } from "@/services/forms.service";

const timeSlots = [
  "10:00 AM IST",
  "11:30 AM IST",
  "02:00 PM IST",
  "04:00 PM IST",
  "06:00 PM IST",
  "07:30 PM IST",
];

const topics = [
  "Website / Product Redesign",
  "New SaaS or Web Platform",
  "Mobile App Scoping",
  "Applied AI Integration",
  "Dedicated Engineering Pod",
];

const Meeting: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    meetingDate: "",
    meetingTimeSlot: timeSlots[1],
    meetingTopic: topics[0],
    meetingAgenda: "",
    _hp: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (formData.name.trim().length < 2) errs.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()))
      errs.email = "Enter a valid email.";
    if (!formData.meetingDate) errs.meetingDate = "Pick a preferred date.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      await formsService.submitMeeting({
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim(),
      });
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0A0F1F] placeholder:text-[#94A3B8] outline-none transition focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/15";

  return (
    <div className="pt-28 sm:pt-32 pb-20">
      <SEO
        title="Book a Discovery Call — NexoraLab Technologies"
        description="Schedule a 25-minute technical discovery call directly with our lead engineers."
      />

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#00B8FF]" />
              Discovery Call
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.06] font-['Space_Grotesk']">
              Talk directly with our{" "}
              <span className="nx-shimmer-text">engineering lead.</span>
            </h1>
            <p className="text-base text-[#475569] leading-relaxed">
              No scripted sales pitch. Spend 25 minutes discussing scope,
              architecture options, redesign direction, and realistic timelines.
            </p>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F6F8FC] p-6 space-y-3 text-sm text-[#334155]">
              <div className="flex items-center gap-3">
                <HiVideoCamera className="text-[#0052FF] text-lg shrink-0" />
                <span>Google Meet link emailed immediately after confirmation</span>
              </div>
              <div className="flex items-center gap-3">
                <HiClock className="text-[#0052FF] text-lg shrink-0" />
                <span>25 minutes • Mon–Sat (9:00 AM – 8:00 PM IST)</span>
              </div>
              <div className="flex items-center gap-3">
                <HiCalendar className="text-[#0052FF] text-lg shrink-0" />
                <span>Optional mutual NDA available beforehand</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E2E8F0] bg-[#F6F8FC] p-7 sm:p-10">
              {isSuccess ? (
                <div className="py-12 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10B981]/10 text-[#059669]">
                    <HiCheckCircle className="text-3xl" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                    Call booked!
                  </h2>
                  <p className="text-sm text-[#475569] max-w-md mx-auto">
                    Confirmed for <strong>{formData.meetingDate}</strong> at{" "}
                    <strong>{formData.meetingTimeSlot}</strong>. We&apos;ll send
                    the Meet invite to <strong>{formData.email}</strong>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        className={inputClass}
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className={inputClass}
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        value={formData.meetingDate}
                        onChange={(e) => setFormData({ ...formData, meetingDate: e.target.value })}
                        className={inputClass}
                      />
                      {errors.meetingDate && (
                        <p className="mt-1 text-xs text-red-600">{errors.meetingDate}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                        Topic
                      </label>
                      <select
                        value={formData.meetingTopic}
                        onChange={(e) => setFormData({ ...formData, meetingTopic: e.target.value })}
                        className={inputClass}
                      >
                        {topics.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0A0F1F] mb-2">
                      Choose a Time Slot
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {timeSlots.map((slot) => (
                        <button
                          type="button"
                          key={slot}
                          onClick={() => setFormData({ ...formData, meetingTimeSlot: slot })}
                          className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition cursor-pointer ${
                            formData.meetingTimeSlot === slot
                              ? "border-[#0052FF] bg-[#0052FF] text-white"
                              : "border-[#CBD5E1] bg-white text-[#0A0F1F] hover:border-[#0052FF]"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                      Agenda / Notes
                    </label>
                    <textarea
                      rows={3}
                      value={formData.meetingAgenda}
                      onChange={(e) => setFormData({ ...formData, meetingAgenda: e.target.value })}
                      placeholder="What would you like to cover on the call?"
                      className={inputClass}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="nx-btn-primary w-full py-3.5 text-sm disabled:opacity-60"
                  >
                    <span>{isSubmitting ? "Confirming..." : "Confirm Discovery Call"}</span>
                    <HiArrowRight className="text-sm" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Meeting;
