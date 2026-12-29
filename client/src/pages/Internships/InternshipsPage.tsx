import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiAcademicCap,
  HiArrowRight,
  HiCheckBadge,
  HiDocumentCheck,
  HiMagnifyingGlass,
  HiClock,
  HiMapPin,
  HiSparkles,
  HiChevronDown,
  HiInformationCircle,
  HiRocketLaunch,
  HiCodeBracket,
  HiUserGroup,
} from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { Reveal, SpotlightCard } from "@/components/common/MotionPrimitives";
import {
  INTERNSHIP_CATEGORIES,
  INTERNSHIP_ROLES,
  INTERNSHIP_STEPS,
  INTERNSHIP_FAQS,
  type InternshipCategory,
} from "@/data/internships";

const categoryAccent: Record<InternshipCategory, string> = {
  Engineering: "bg-[#0052FF]/10 text-[#0052FF] border-[#0052FF]/20",
  "AI & Data": "bg-[#5B2EFF]/10 text-[#5B2EFF] border-[#5B2EFF]/20",
  "Design & Creative": "bg-[#EC4899]/10 text-[#BE185D] border-[#EC4899]/20",
  "Marketing & Ads": "bg-[#F59E0B]/12 text-[#B45309] border-[#F59E0B]/25",
  "Cloud, QA & Security": "bg-[#0EA5E9]/12 text-[#0369A1] border-[#0EA5E9]/25",
  "Business & Operations": "bg-[#10B981]/10 text-[#047857] border-[#10B981]/20",
};

const InternshipsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<"All" | InternshipCategory>("All");
  const [search, setSearch] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredRoles = useMemo(() => {
    const q = search.trim().toLowerCase();
    return INTERNSHIP_ROLES.filter((role) => {
      const catMatch = selectedCategory === "All" || role.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        role.title.toLowerCase().includes(q) ||
        role.category.toLowerCase().includes(q) ||
        role.summary.toLowerCase().includes(q) ||
        role.skills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, search]);

  const internshipSchemas = useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "EducationalOccupationalProgram",
        name: "NexoraLab Technologies 2026 Free Remote Internship Program",
        description:
          "Apply for 24+ free remote (work from home) unpaid internship roles in Software Development, Full-Stack, React, Python, AI/ML, Data Science, UI/UX Design, Digital Marketing, SEO, Cloud, DevOps, QA, Cybersecurity, HR & Business Development with official Offer Letter and verified Completion Certificate.",
        url: "https://nexoralabtechnologies.com/internships",
        programType: "Internship",
        educationalProgramMode: "online",
        timeToComplete: "P2M",
        applicationDeadline: "2026-12-31",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
          category: "Free Unpaid Internship",
          availability: "https://schema.org/InStock",
          url: "https://nexoralabtechnologies.com/internships/apply",
        },
        educationalCredentialAwarded: [
          "Official Internship Offer Letter",
          "Verified Certificate of Internship Completion",
          "Letter of Recommendation (Top Performers)",
        ],
        provider: {
          "@type": "Organization",
          name: "NexoraLab Technologies",
          url: "https://nexoralabtechnologies.com",
          logo: "https://nexoralabtechnologies.com/Circlelogo.png",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Siwan",
            addressRegion: "Bihar",
            postalCode: "841226",
            addressCountry: "IN",
          },
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Open Remote Internship Roles (2026) — NexoraLab Technologies",
        numberOfItems: INTERNSHIP_ROLES.length,
        itemListElement: INTERNSHIP_ROLES.map((role, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: role.title,
          description: role.summary,
          url: `https://nexoralabtechnologies.com/internships/apply?role=${encodeURIComponent(
            role.title
          )}`,
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: INTERNSHIP_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://nexoralabtechnologies.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Internships",
            item: "https://nexoralabtechnologies.com/internships",
          },
        ],
      },
    ],
    []
  );

  return (
    <div className="pt-28 sm:pt-32">
      <SEO
        title="Free Remote Internship with Certificate & Offer Letter (2026) | NexoraLab Technologies"
        description="Apply online for 24+ free remote (WFH) internships in Web Development, React, MERN, Python, AI/ML, Data Science, UI/UX, Digital Marketing, SEO, DevOps, QA, HR & Sales. Zero fee unpaid program with Official Offer Letter & Verified Completion Certificate for students across Bihar & India."
        keywords={[
          "internship",
          "online internship",
          "remote internship",
          "work from home internship",
          "virtual internship India",
          "free internship with certificate",
          "unpaid internship with certificate",
          "internship with offer letter",
          "verified internship certificate",
          "summer internship 2026",
          "winter internship 2026",
          "internship for college students",
          "internship for freshers",
          "free online internship India",
          "best internship website India",
          "IT internship for students",
          "software internship India",
          "BTech internship",
          "BCA internship",
          "MCA internship",
          "BSc IT internship",
          "polytechnic diploma internship",
          "BBA MBA internship",
          "final year internship project",
          "web development internship",
          "frontend developer internship",
          "React JS internship",
          "MERN stack internship",
          "full stack developer internship",
          "backend developer internship",
          "Node JS internship",
          "Python internship",
          "Java internship",
          "Android app development internship",
          "Flutter internship",
          "AI ML internship for students",
          "data science internship",
          "data analyst internship",
          "UI UX design internship",
          "graphic design internship",
          "video editing internship",
          "digital marketing internship",
          "SEO internship",
          "social media marketing internship",
          "Google Ads Meta Ads internship",
          "content writing internship",
          "cybersecurity internship",
          "cloud DevOps internship",
          "QA software testing internship",
          "HR internship",
          "business development internship",
          "sales internship",
          "internship in Bihar",
          "software internship in Bihar",
          "IT internship in Siwan",
          "internship in Patna",
          "internship in Muzaffarpur",
          "internship in Gaya",
          "internship in Chapra",
          "internship in Gopalganj",
          "internship in Darbhanga",
          "internship in Bhagalpur",
          "remote internship Siwan",
          "NexoraLab Technologies internship",
          "NexoraLab internship",
        ]}
        schema={internshipSchemas}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] pb-16 lg:pb-20">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #00B8FF 0%, #5B2EFF 60%, transparent 75%)" }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-3xl space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="nx-eyebrow">
                  <span className="h-2 w-2 rounded-[2px] bg-[#0052FF]" />
                  2026 Internship Program
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/30 bg-[#FFFBEB] px-3 py-1 text-[11px] font-mono font-semibold text-[#B45309]">
                  <HiInformationCircle className="text-sm" />
                  100% Unpaid • Zero Fee
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.08] sm:leading-[1.06] font-['Space_Grotesk']">
                Launch your career with{" "}
                <span className="nx-shimmer-text">real agency internships.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl">
                Choose from <strong>{INTERNSHIP_ROLES.length} hands-on roles</strong> across
                Engineering, AI, Design, Digital Marketing, Cloud, QA, and Business. All
                internships are <strong>Unpaid</strong> with an{" "}
                <strong>Official Offer Letter</strong> upon selection and a{" "}
                <strong>Verified Completion Certificate</strong> after project delivery.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link to="/internships/apply" className="nx-btn-primary px-6 py-3.5 text-sm">
                  <HiAcademicCap className="text-lg" />
                  <span>Register &amp; Apply</span>
                  <HiArrowRight className="text-sm" />
                </Link>
                <Link
                  to="/internship-portal"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0052FF]/30 bg-[#EEF4FF] px-5 py-3.5 text-sm font-semibold text-[#0052FF] hover:bg-[#0052FF] hover:text-white transition-colors"
                >
                  <span>Student Login / Portal</span>
                </Link>
                <a
                  href="#all-roles"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-3.5 text-sm font-semibold text-[#0A0F1F] hover:border-[#0052FF] hover:text-[#0052FF] transition-colors"
                >
                  <span>All {INTERNSHIP_ROLES.length} Roles</span>
                </a>
              </div>
            </div>

            {/* Key Guarantees Card */}
            <div className="w-full lg:w-[370px] shrink-0 rounded-3xl border border-[#DCE5F5] bg-[#F6F8FC] p-6 space-y-4">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[#0052FF]">
                Program Highlights
              </p>
              <ul className="space-y-3 text-sm text-[#0A0F1F]">
                <li className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0052FF]/10 text-[#0052FF]">
                    <HiDocumentCheck className="text-lg" />
                  </div>
                  <div>
                    <div className="font-semibold">Official Offer Letter</div>
                    <p className="text-xs text-[#64748B]">Sent immediately upon selection for onboarding &amp; college records.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#5B2EFF]/10 text-[#5B2EFF]">
                    <HiCheckBadge className="text-lg" />
                  </div>
                  <div>
                    <div className="font-semibold">Completion Certificate</div>
                    <p className="text-xs text-[#64748B]">Verified certificate after completing assigned tasks &amp; duration.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#10B981]/10 text-[#047857]">
                    <HiCodeBracket className="text-lg" />
                  </div>
                  <div>
                    <div className="font-semibold">Unpaid • Skill-First Cohort</div>
                    <p className="text-xs text-[#64748B]">Zero tuition or fee. Gain real GitHub/portfolio work + LoR for top performers.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Strip */}
      <section className="bg-[#EEF4FF] border-b border-[#DCE5F5] py-5">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4 text-center sm:text-left">
          {[
            { icon: HiUserGroup, label: "Open Roles", val: `${INTERNSHIP_ROLES.length}+ Domains` },
            { icon: HiClock, label: "Flexible Duration", val: "1 to 6 Months" },
            { icon: HiMapPin, label: "Work Mode", val: "100% Remote (WFH)" },
            { icon: HiSparkles, label: "Stipend Policy", val: "Unpaid + Cert & Offer" },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex items-center justify-center sm:justify-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-[#DCE5F5] text-[#0052FF]">
                  <Icon className="text-lg" />
                </div>
                <div className="text-left">
                  <div className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#64748B]">
                    {stat.label}
                  </div>
                  <div className="text-sm font-bold text-[#0A0F1F]">{stat.val}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* All Roles Directory */}
      <section id="all-roles" className="bg-[#F6F8FC] py-16 lg:py-24 scroll-mt-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="nx-eyebrow mb-3">
                <span className="h-2 w-2 rounded-[2px] bg-[#5B2EFF]" />
                All Available Tracks
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0A0F1F] font-['Space_Grotesk'] tracking-[-0.03em]">
                Pick the internship role that fits your goal
              </h2>
            </div>

            <div className="relative w-full md:w-80">
              <HiMagnifyingGlass className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] text-lg" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search React, SEO, AI, Figma..."
                className="w-full rounded-xl border border-[#CBD5E1] bg-white pl-10 pr-4 py-2.5 text-sm text-[#0A0F1F] placeholder:text-[#94A3B8] outline-none focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/15"
              />
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2 mb-10">
            {INTERNSHIP_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const count =
                cat === "All"
                  ? INTERNSHIP_ROLES.length
                  : INTERNSHIP_ROLES.filter((r) => r.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "border-[#0052FF] bg-[#0052FF] text-white shadow-[0_8px_20px_-8px_rgba(0,82,255,0.6)]"
                      : "border-[#CBD5E1] bg-white text-[#334155] hover:border-[#0052FF]/50 hover:text-[#0052FF]"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-mono ${
                      active ? "bg-white/20 text-white" : "bg-[#F1F5F9] text-[#64748B]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Roles Grid */}
          {filteredRoles.length === 0 ? (
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-12 text-center">
              <p className="text-base font-semibold text-[#0A0F1F]">
                No roles matched &ldquo;{search}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All");
                }}
                className="mt-4 text-sm font-semibold text-[#0052FF] hover:underline cursor-pointer"
              >
                Reset filters &amp; show all {INTERNSHIP_ROLES.length} roles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredRoles.map((role, idx) => (
                <Reveal key={role.id} delay={Math.min(idx * 0.03, 0.25)} y={14}>
                  <SpotlightCard className="nx-card flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span
                          className={`rounded-md border px-2.5 py-0.5 text-[10.5px] font-mono font-semibold ${categoryAccent[role.category]}`}
                        >
                          {role.category}
                        </span>
                        <span className="rounded-md bg-[#FFFBEB] border border-[#F59E0B]/25 px-2 py-0.5 text-[10px] font-mono font-semibold text-[#B45309]">
                          Unpaid
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-[#0A0F1F] font-['Space_Grotesk'] leading-snug">
                        {role.title}
                      </h3>

                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569]">
                        {role.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {role.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md bg-[#F1F5F9] px-2 py-0.5 text-[11px] font-medium text-[#334155]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#EEF2F6] space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#64748B]">
                        <span className="inline-flex items-center gap-1">
                          <HiClock className="text-[#0052FF]" />
                          {role.duration}
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-[#047857]">
                          <HiCheckBadge className="text-sm" />
                          {role.perks}
                        </span>
                      </div>

                      <Link
                        to={`/internships/apply?role=${encodeURIComponent(role.title)}`}
                        state={{ role: role.title }}
                        className="nx-btn-dark w-full justify-between px-4 py-2.5 text-xs"
                      >
                        <span>Apply for This Role</span>
                        <HiArrowRight className="text-xs" />
                      </Link>
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-16 lg:py-24 border-y border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="nx-eyebrow mb-3">
              <span className="h-2 w-2 rounded-[2px] bg-[#00B8FF]" />
              Simple Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A0F1F] font-['Space_Grotesk'] tracking-[-0.03em]">
              From application to verified certificate in 4 steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INTERNSHIP_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.06} y={14}>
                <div className="h-full rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 space-y-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0052FF] text-xs font-mono font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-[#F6F8FC] py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="nx-eyebrow mb-3">
              <span className="h-2 w-2 rounded-[2px] bg-[#0052FF]" />
              Frequently Asked
            </span>
            <h2 className="text-3xl font-bold text-[#0A0F1F] font-['Space_Grotesk'] tracking-[-0.03em]">
              Internship Policy &amp; FAQs
            </h2>
          </div>

          <div className="space-y-3">
            {INTERNSHIP_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm sm:text-[15px] font-semibold text-[#0A0F1F] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <HiChevronDown
                      className={`shrink-0 text-[#0052FF] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="border-t border-[#F1F5F9] px-6 py-4 text-sm leading-relaxed text-[#475569]">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8"
            style={{
              background:
                "linear-gradient(125deg, #0052FF 0%, #2E3BFF 48%, #5B2EFF 100%)",
            }}
          >
            <div className="max-w-xl space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-mono font-semibold">
                <HiRocketLaunch />
                <span>Applications Open for 2026</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] tracking-[-0.03em]">
                Ready to earn your Offer Letter &amp; real experience?
              </h2>
              <p className="text-sm sm:text-base text-white/85">
                Fill out the 2-minute application form. Zero registration fees — 100%
                transparent unpaid program with verified certification.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/internships/apply"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#0052FF] hover:bg-[#EEF4FF] transition-colors"
              >
                <span>Open Application Form</span>
                <HiArrowRight className="text-sm" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <span>Ask a Question</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InternshipsPage;
