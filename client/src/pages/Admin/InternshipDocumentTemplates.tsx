import React from "react";
import nexoraIcon from "@/assets/logo/NexoraIcon.png";

const NEXORA_CIRCLE_LOGO = "/Circlelogo.png";

export interface InternshipDocData {
  docType: "offer" | "certificate";
  docId: string;
  internName: string;
  email: string;
  phone: string;
  cityState: string;
  college: string;
  degree: string;
  role: string;
  duration: string;
  startDate: string;
  endDate: string;
  issueDate: string;
  signatoryName: string;
  signatoryTitle: string;
  customNote: string;
  showSeal: boolean;
  showSignature: boolean;
  customSealUrl?: string;
  customSignatureUrl?: string;
}

const formatDisplayDate = (value: string): string => {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

/**
 * Official Circular Rubber Stamp / Company Seal SVG (or custom uploaded PNG)
 */
export const OfficialCompanySeal: React.FC<{
  customSealUrl?: string;
  size?: number;
}> = ({ customSealUrl, size = 128 }) => {
  if (customSealUrl) {
    return (
      <img
        src={customSealUrl}
        alt="Official Company Seal"
        style={{ width: size, height: size }}
        className="object-contain select-none opacity-95"
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      xmlns="http://www.w3.org/2000/svg"
      className="select-none"
      style={{ transform: "rotate(-9deg)" }}
      aria-label="NexoraLab Technologies Official Seal"
    >
      <defs>
        {/* Top semicircle: left -> right clockwise (upright) */}
        <path
          id="nx-seal-top-arc"
          d="M 34,110 A 76,76 0 0,1 186,110"
          fill="none"
        />
        {/* Bottom semicircle: left -> right counter-clockwise (upright) */}
        <path
          id="nx-seal-bottom-arc"
          d="M 23,110 A 87,87 0 0,0 197,110"
          fill="none"
        />
      </defs>

      {/* Outer rings */}
      <circle
        cx="110"
        cy="110"
        r="104"
        fill="rgba(0, 82, 255, 0.035)"
        stroke="#1E3A8A"
        strokeWidth="3.2"
      />
      <circle
        cx="110"
        cy="110"
        r="96"
        fill="none"
        stroke="#1E3A8A"
        strokeWidth="1.4"
        strokeDasharray="4 3"
      />
      <circle
        cx="110"
        cy="110"
        r="65"
        fill="none"
        stroke="#1E3A8A"
        strokeWidth="1.8"
      />

      {/* Curved company name (top, upright) */}
      <text
        fill="#1E3A8A"
        fontSize="12.5"
        fontWeight="800"
        letterSpacing="1.6"
        fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
      >
        <textPath href="#nx-seal-top-arc" startOffset="50%" textAnchor="middle">
          NEXORALAB TECHNOLOGIES
        </textPath>
      </text>

      {/* Curved HQ text (bottom, upright) */}
      <text
        fill="#1E3A8A"
        fontSize="11"
        fontWeight="700"
        letterSpacing="1.8"
        fontFamily="'JetBrains Mono', monospace"
      >
        <textPath href="#nx-seal-bottom-arc" startOffset="50%" textAnchor="middle">
          SIWAN • BIHAR • INDIA
        </textPath>
      </text>

      {/* Side separator stars centered cleanly in ring band */}
      <text x="29.5" y="114" fill="#1E3A8A" fontSize="11" fontWeight="bold" textAnchor="middle">
        ★
      </text>
      <text x="190.5" y="114" fill="#1E3A8A" fontSize="11" fontWeight="bold" textAnchor="middle">
        ★
      </text>

      {/* Center brand mark + verified stamp */}
      <image
        href={nexoraIcon}
        x="88"
        y="50"
        width="44"
        height="34"
        opacity="0.22"
        preserveAspectRatio="xMidYMid meet"
      />
      <text
        x="110"
        y="94"
        fill="#0052FF"
        fontSize="11"
        fontWeight="800"
        letterSpacing="2"
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
      >
        OFFICIAL
      </text>
      <line x1="68" y1="101" x2="152" y2="101" stroke="#1E3A8A" strokeWidth="1.2" />
      <text
        x="110"
        y="119"
        fill="#1E3A8A"
        fontSize="14"
        fontWeight="900"
        letterSpacing="1.6"
        textAnchor="middle"
        fontFamily="'Space Grotesk', Arial, sans-serif"
      >
        VERIFIED
      </text>
      <line x1="68" y1="126" x2="152" y2="126" stroke="#1E3A8A" strokeWidth="1.2" />
      <text
        x="110"
        y="141"
        fill="#1E3A8A"
        fontSize="10"
        fontWeight="700"
        letterSpacing="1.4"
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
      >
        ★ EST. 2025 ★
      </text>
    </svg>
  );
};

/**
 * Clean Handwritten Executive Signature SVG (or custom uploaded PNG)
 */
export const OfficialSignature: React.FC<{
  customSignatureUrl?: string;
  signatoryName?: string;
}> = ({ customSignatureUrl, signatoryName = "Vikram Sah" }) => {
  if (customSignatureUrl) {
    return (
      <img
        src={customSignatureUrl}
        alt={`${signatoryName} Signature`}
        className="h-14 w-auto max-w-[180px] object-contain select-none"
      />
    );
  }

  return (
    <svg
      width="175"
      height="56"
      viewBox="0 0 260 80"
      xmlns="http://www.w3.org/2000/svg"
      className="select-none"
      aria-label={`Signature of ${signatoryName}`}
    >
      {/* Stylized fountain-pen cursive signature stroke */}
      <path
        d="M 14 20 C 20 35, 30 58, 38 60 C 48 62, 58 22, 72 14 C 76 11, 74 28, 70 46 C 78 36, 86 24, 94 26 C 98 27, 94 45, 102 44 C 110 43, 118 18, 122 16 C 125 14, 118 46, 125 46 C 132 46, 138 30, 145 30 C 151 30, 149 44, 156 43 C 164 42, 168 31, 174 32 C 180 33, 179 44, 188 41 C 198 38, 206 18, 214 18 C 220 18, 212 45, 222 44 C 232 43, 240 34, 248 33"
        fill="none"
        stroke="#0F172A"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 28 66 C 85 56, 155 52, 242 54"
        fill="none"
        stroke="#0052FF"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="96" cy="18" r="2.2" fill="#0F172A" />
    </svg>
  );
};

/**
 * A4 Portrait Official Internship Offer Letter
 */
export const OfferLetterDocument: React.FC<{ data: InternshipDocData }> = ({ data }) => {
  return (
    <div
      id="nx-printable-doc"
      className="relative mx-auto box-border flex flex-col justify-between bg-white text-[#0A0F1F] shadow-2xl overflow-hidden"
      style={{
        width: "210mm",
        height: "297mm",
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      }}
    >
      {/* Top Angled Executive Header Band */}
      <div className="relative shrink-0 overflow-hidden bg-white">
        <div
          className="h-[10px] w-full"
          style={{
            background: "linear-gradient(90deg, #0A1B4D 0%, #0052FF 52%, #5B2EFF 100%)",
          }}
        />
        <div className="h-[2.5px] w-full bg-[#D4AF37]" />

        {/* Subtle geometric corner accent top-right */}
        <svg
          className="pointer-events-none absolute top-0 right-0 w-[180px] h-[112px] z-0"
          viewBox="0 0 180 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <polygon points="48,0 180,0 180,112" fill="#F4F7FF" />
          <polygon points="108,0 180,0 180,72" fill="#0052FF" fillOpacity="0.08" />
          <line x1="48" y1="0" x2="180" y2="112" stroke="#D4AF37" strokeWidth="1.2" opacity="0.6" />
        </svg>

        {/* Letterhead Row */}
        <div className="relative z-10 flex items-center justify-between gap-6 px-11 pt-6 pb-5 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-4">
            <img
              src={NEXORA_CIRCLE_LOGO}
              alt="NexoraLab Technologies Official Logo"
              className="h-[68px] w-[68px] object-contain shrink-0"
            />
            <div>
              <div
                className="text-[24px] font-extrabold tracking-[-0.03em] text-[#0A1B4D] leading-none"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Nexora<span className="text-[#0052FF]">Lab</span>{" "}
                <span className="text-[16px] font-bold tracking-[0.1em] uppercase text-[#0A1B4D]">
                  Technologies
                </span>
              </div>
              <div className="mt-1.5 text-[9.5px] font-mono font-semibold uppercase tracking-[0.2em] text-[#5B2EFF]">
                Innovate • Build • Elevate
              </div>
              <div className="mt-1 text-[10px] text-[#64748B]">
                Software Engineering • AI Automation • Digital Growth
              </div>
            </div>
          </div>

          <div className="text-right text-[10px] leading-[1.6] text-[#475569]">
            <span className="mb-1.5 inline-block rounded-full bg-[#0A1B4D] px-3.5 py-1 text-[9.5px] font-mono font-bold uppercase tracking-[0.16em] text-[#FDE68A]">
              Offer Letter
            </span>
            <div className="font-bold text-[#0A1B4D]">Siwan, Bihar 841226, India</div>
            <div>nexoralabtechnologies.com</div>
            <div>nexoralabtechnologies@gmail.com</div>
            <div className="font-semibold text-[#0A0F1F]">+91 63617 02571</div>
          </div>
        </div>
      </div>

      {/* Subtle official circular logo watermark */}
      <img
        src={NEXORA_CIRCLE_LOGO}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-[330px] opacity-[0.05] select-none"
      />

      {/* Main Content */}
      <div className="relative z-10 flex-1 px-11 pt-5 pb-5 flex flex-col">
        {/* 4-Column Executive Reference Strip */}
        <div className="grid grid-cols-4 gap-3 rounded-xl border border-[#DCE5F5] bg-[#F4F7FF] px-4 py-2.5 text-[10px]">
          <div>
            <div className="font-mono uppercase tracking-[0.12em] text-[#64748B] text-[8.5px]">
              Ref Number
            </div>
            <div className="font-mono font-bold text-[#0052FF] text-[10.5px] mt-0.5 truncate">
              {data.docId}
            </div>
          </div>
          <div className="border-l border-[#DCE5F5] pl-3">
            <div className="font-mono uppercase tracking-[0.12em] text-[#64748B] text-[8.5px]">
              Issue Date
            </div>
            <div className="font-bold text-[#0A1B4D] mt-0.5">
              {formatDisplayDate(data.issueDate)}
            </div>
          </div>
          <div className="border-l border-[#DCE5F5] pl-3">
            <div className="font-mono uppercase tracking-[0.12em] text-[#64748B] text-[8.5px]">
              Work Mode
            </div>
            <div className="font-bold text-[#0A1B4D] mt-0.5">100% Remote (WFH)</div>
          </div>
          <div className="border-l border-[#DCE5F5] pl-3">
            <div className="font-mono uppercase tracking-[0.12em] text-[#64748B] text-[8.5px]">
              Program Type
            </div>
            <div className="font-bold text-[#92400E] mt-0.5">Unpaid + Cert</div>
          </div>
        </div>

        {/* Recipient Card */}
        <div className="mt-4 rounded-xl border border-[#DCE5F5] border-l-4 border-l-[#0052FF] bg-[#FFFFFF] px-5 py-3 shadow-[0_4px_16px_rgba(10,27,77,0.04)]">
          <div className="text-[9px] font-mono font-bold uppercase tracking-[0.14em] text-[#64748B]">
            Addressed To
          </div>
          <div
            className="text-[16px] font-bold text-[#0A1B4D] mt-0.5 leading-snug"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {data.internName || "Intern Full Name"}
          </div>
          <div className="text-[11.5px] font-medium text-[#334155]">
            {data.college || "College / Institute"}
            {data.degree ? <span className="text-[#64748B]"> • {data.degree}</span> : null}
          </div>
          <div className="text-[10.5px] text-[#64748B] mt-0.5">
            {[data.cityState, data.email, data.phone].filter(Boolean).join("  |  ")}
          </div>
        </div>

        {/* Subject Banner */}
        <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-[#D4AF37]/55 bg-[#FFFDF5] px-4 py-2 text-[12px]">
          <span className="h-2.5 w-2.5 rotate-45 bg-[#D4AF37] shrink-0" />
          <span className="font-mono font-bold uppercase tracking-[0.08em] text-[#92400E] text-[10px]">
            Subject:
          </span>
          <span className="font-bold text-[#0A1B4D]">
            Offer of Unpaid Remote Internship — {data.role}
          </span>
        </div>

        {/* Letter Body */}
        <div className="mt-4 space-y-2.5 text-[11.7px] leading-[1.62] text-[#1E293B]">
          <p>
            Dear <strong className="text-[#0A1B4D]">{data.internName || "Candidate"}</strong>,
          </p>

          <p>
            Congratulations! We are pleased to extend an offer for the{" "}
            <strong>Unpaid Remote Internship</strong> position of{" "}
            <strong className="text-[#0052FF]">{data.role}</strong> at{" "}
            <strong>NexoraLab Technologies</strong>. We were impressed by your passion to learn
            and are excited to welcome you to our 2026 virtual cohort for hands-on industry exposure.
          </p>

          {/* Compact Structured Terms Table */}
          <div className="my-3 overflow-hidden rounded-xl border border-[#CBD5E1]">
            <div className="bg-[#0A1B4D] px-4 py-1.5 text-[9.5px] font-mono font-bold uppercase tracking-[0.16em] text-[#FDE68A]">
              Internship Engagement Summary
            </div>
            <table className="w-full text-[11.2px]">
              <tbody className="divide-y divide-[#E2E8F0]">
                <tr>
                  <td className="w-40 bg-[#F8FAFC] px-4 py-1.5 font-semibold text-[#0A1B4D]">
                    Position / Role
                  </td>
                  <td className="px-4 py-1.5 font-bold text-[#0052FF]">{data.role}</td>
                </tr>
                <tr>
                  <td className="bg-[#F8FAFC] px-4 py-1.5 font-semibold text-[#0A1B4D]">
                    Work Mode
                  </td>
                  <td className="px-4 py-1.5">100% Remote (Work From Home • Flexible Hours)</td>
                </tr>
                <tr>
                  <td className="bg-[#F8FAFC] px-4 py-1.5 font-semibold text-[#0A1B4D]">
                    Duration &amp; Tenure
                  </td>
                  <td className="px-4 py-1.5">
                    <strong>{data.duration}</strong> ({formatDisplayDate(data.startDate)} to{" "}
                    {formatDisplayDate(data.endDate)})
                  </td>
                </tr>
                <tr>
                  <td className="bg-[#F8FAFC] px-4 py-1.5 font-semibold text-[#0A1B4D]">
                    Stipend / Fee Policy
                  </td>
                  <td className="px-4 py-1.5">
                    <strong>Unpaid</strong> (Learning-focused program • Zero registration fee)
                  </td>
                </tr>
                <tr>
                  <td className="bg-[#F8FAFC] px-4 py-1.5 font-semibold text-[#0A1B4D]">
                    Certification
                  </td>
                  <td className="px-4 py-1.5">
                    Verified Completion Certificate + LoR (for top performers)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Crisp Key Terms Bullets */}
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]/80 px-4 py-2.5 space-y-1 text-[11px] leading-[1.55]">
            <div className="text-[9.5px] font-mono font-bold uppercase tracking-[0.14em] text-[#0A1B4D] mb-1">
              Key Terms &amp; Guidelines
            </div>
            <div className="flex gap-2">
              <span className="font-bold text-[#0052FF]">01.</span>
              <span>
                <strong>Deliverables:</strong> Complete assigned tasks, reviews, and weekly updates
                honestly and within agreed timelines.
              </span>
            </div>
            <div className="flex gap-2">
              <span className="font-bold text-[#0052FF]">02.</span>
              <span>
                <strong>Confidentiality:</strong> Internal code, client data, and studio assets
                shared during the cohort must remain strictly confidential.
              </span>
            </div>
            <div className="flex gap-2">
              <span className="font-bold text-[#0052FF]">03.</span>
              <span>
                <strong>Completion Credential:</strong> The verified Certificate of Completion with
                unique ID is issued after fulfilling tenure &amp; assigned project milestones.
              </span>
            </div>
          </div>

          {data.customNote && (
            <p className="rounded-lg border-l-4 border-[#5B2EFF] bg-[#EEF4FF]/70 px-3.5 py-2 text-[11px] text-[#1E293B]">
              {data.customNote}
            </p>
          )}

          <p className="pt-0.5">
            Please confirm your acceptance by replying to our official email or WhatsApp onboarding
            message. We warmly welcome you to <strong>NexoraLab Technologies</strong> and look
            forward to a rewarding journey together!
          </p>
        </div>

        {/* Executive Signature + Seal (Centered & Balanced) & Acceptance Row */}
        <div className="mt-auto pt-5 border-t border-[#E2E8F0] flex items-end justify-between gap-6">
          {/* Combined Seal & Authorized Signature Block */}
          <div className="flex flex-col items-center text-center w-[240px]">
            <div className="text-[10.5px] text-[#475569] mb-1.5">
              For <strong className="text-[#0A1B4D]">NexoraLab Technologies</strong>,
            </div>

            <div className="relative h-[108px] w-full flex items-center justify-center">
              {data.showSeal && (
                <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 opacity-[0.42]">
                  <OfficialCompanySeal customSealUrl={data.customSealUrl} size={102} />
                </div>
              )}
              {data.showSignature && (
                <div className="relative z-10 mt-2">
                  <OfficialSignature
                    customSignatureUrl={data.customSignatureUrl}
                    signatoryName={data.signatoryName}
                  />
                </div>
              )}
            </div>

            <div className="relative z-10 border-t-[1.5px] border-[#0A1B4D] pt-1.5 w-full">
              <div className="text-[12.5px] font-bold text-[#0A1B4D]">
                {data.signatoryName || "Vikram Sah"}
              </div>
              <div className="text-[10px] font-semibold text-[#0052FF]">
                {data.signatoryTitle || "Founder & Director"}
              </div>
              <div className="text-[9px] text-[#64748B]">NexoraLab Technologies</div>
            </div>
          </div>

          {/* Candidate Acceptance Card */}
          <div className="w-56 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 text-[9.5px] text-[#475569] space-y-5">
            <div>
              <div className="font-mono font-bold uppercase tracking-[0.12em] text-[#0A1B4D]">
                Candidate Acceptance
              </div>
              <div className="text-[8.5px] text-[#64748B] mt-0.5 leading-snug">
                I accept the above unpaid remote internship terms &amp; conditions.
              </div>
            </div>
            <div className="border-t border-[#94A3B8] pt-1 flex justify-between font-medium text-[#334155]">
              <span>Signature</span>
              <span>Date</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Executive Footer Bar */}
      <div className="shrink-0">
        <div className="h-[2px] w-full bg-[#D4AF37]" />
        <div className="bg-[#0A1B4D] px-11 py-2.5 flex items-center justify-between text-[9px] font-mono text-[#E2E8F0]">
          <span>REF: {data.docId} • VERIFIED DIGITAL OFFER LETTER</span>
          <span className="text-[#FDE68A]">NEXORALABTECHNOLOGIES.COM • +91 63617 02571</span>
        </div>
      </div>
    </div>
  );
};

/**
 * Crisp circular geometric rosette badge (cleanly proportioned, zero clipping)
 */
const LaurelSealBackdrop: React.FC = () => (
  <svg
    width="176"
    height="136"
    viewBox="0 0 176 136"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="pointer-events-none select-none"
    aria-hidden="true"
  >
    {/* Left laurel branch */}
    <path d="M54 118 C24 100, 14 68, 28 34" stroke="#C9A227" strokeWidth="1.6" strokeLinecap="round" />
    {[
      [25, 42, -32],
      [20, 58, -14],
      [22, 74, 6],
      [29, 90, 26],
      [40, 104, 44],
    ].map(([cx, cy, rot], i) => (
      <ellipse
        key={`l-${i}`}
        cx={cx}
        cy={cy}
        rx="4"
        ry="9.5"
        fill="#D4AF37"
        fillOpacity="0.82"
        transform={`rotate(${rot} ${cx} ${cy})`}
      />
    ))}
    {/* Right laurel branch */}
    <path d="M122 118 C152 100, 162 68, 148 34" stroke="#C9A227" strokeWidth="1.6" strokeLinecap="round" />
    {[
      [151, 42, 32],
      [156, 58, 14],
      [154, 74, -6],
      [147, 90, -26],
      [136, 104, -44],
    ].map(([cx, cy, rot], i) => (
      <ellipse
        key={`r-${i}`}
        cx={cx}
        cy={cy}
        rx="4"
        ry="9.5"
        fill="#D4AF37"
        fillOpacity="0.82"
        transform={`rotate(${rot} ${cx} ${cy})`}
      />
    ))}
  </svg>
);

/**
 * A4 Landscape Official Internship Completion Certificate (Clean Executive Edition)
 * Strictly 297mm × 210mm (1122px × 794px) — zero overlap, zero spill, 100% print-exact.
 */
export const CertificateDocument: React.FC<{ data: InternshipDocData }> = ({ data }) => {
  return (
    <div
      id="nx-printable-doc"
      className="relative mx-auto box-border text-[#0A0F1F] shadow-2xl overflow-hidden bg-white"
      style={{
        width: "297mm",
        height: "210mm",
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      }}
    >
      {/* Clean outer corner accents (flush to paper edge, never covering text) */}
      <svg
        className="pointer-events-none absolute top-0 left-0 w-[190px] h-[190px] z-0"
        viewBox="0 0 190 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="nx-cert-tl" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0A1B4D" />
            <stop offset="100%" stopColor="#0052FF" />
          </linearGradient>
        </defs>
        <polygon points="0,0 160,0 0,160" fill="url(#nx-cert-tl)" />
        <polygon points="0,160 160,0 172,0 0,172" fill="#D4AF37" />
        <polygon points="0,0 92,0 0,92" fill="rgba(255,255,255,0.08)" />
      </svg>

      <svg
        className="pointer-events-none absolute bottom-0 right-0 w-[190px] h-[190px] z-0"
        viewBox="0 0 190 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="nx-cert-br" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#0A1B4D" />
            <stop offset="100%" stopColor="#5B2EFF" />
          </linearGradient>
        </defs>
        <polygon points="190,190 30,190 190,30" fill="url(#nx-cert-br)" />
        <polygon points="190,30 30,190 18,190 190,18" fill="#D4AF37" />
        <polygon points="190,190 98,190 190,98" fill="rgba(255,255,255,0.08)" />
      </svg>

      {/* Main White Card Frame with Gold + Navy Double Border */}
      <div
        className="relative z-10 h-full w-full box-border p-[11mm]"
        style={{ display: "flex" }}
      >
        <div
          className="relative flex-1 box-border border-[2px] border-[#0A1B4D] bg-white p-[3.5mm] flex flex-col shadow-[0_6px_28px_rgba(10,27,77,0.08)]"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #FFFFFF 60%, #F4F7FF 100%)",
          }}
        >
          {/* Inner Brushed Gold Frame */}
          <div className="relative flex-1 box-border border-[1.5px] border-[#C9A227] px-[16mm] py-[10mm] flex flex-col justify-between overflow-hidden">
            {/* Subtle square corner accents */}
            <span className="pointer-events-none absolute top-[5px] left-[5px] h-3.5 w-3.5 border-t-2 border-l-2 border-[#0052FF]" />
            <span className="pointer-events-none absolute top-[5px] right-[5px] h-3.5 w-3.5 border-t-2 border-r-2 border-[#0052FF]" />
            <span className="pointer-events-none absolute bottom-[5px] left-[5px] h-3.5 w-3.5 border-b-2 border-l-2 border-[#0052FF]" />
            <span className="pointer-events-none absolute bottom-[5px] right-[5px] h-3.5 w-3.5 border-b-2 border-r-2 border-[#0052FF]" />

            {/* Subtle official circular logo watermark */}
            <img
              src={NEXORA_CIRCLE_LOGO}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[310px] opacity-[0.055] select-none"
            />

            {/* ROW 1: Header (Official NexoraLab Circle Logo + Brand left, Verified Credential ID right) */}
            <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
              <div className="flex items-center gap-4">
                <img
                  src={NEXORA_CIRCLE_LOGO}
                  alt="NexoraLab Technologies Official Logo"
                  className="h-16 w-16 shrink-0 object-contain"
                />
                <div>
                  <div
                    className="text-[23px] font-extrabold tracking-[-0.03em] text-[#0A1B4D] leading-none"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Nexora<span className="text-[#0052FF]">Lab</span>{" "}
                    <span className="text-[16px] font-bold tracking-[0.08em] uppercase text-[#0A1B4D]">
                      Technologies
                    </span>
                  </div>
                  <div className="mt-1 text-[9.5px] font-mono font-semibold uppercase tracking-[0.18em] text-[#5B2EFF]">
                    Innovate • Build • Elevate
                  </div>
                  <div className="mt-0.5 text-[8.5px] font-mono uppercase tracking-[0.14em] text-[#64748B]">
                    Siwan, Bihar, India • nexoralabtechnologies.com
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[#D4AF37]/70 bg-[#FFFDF4] px-4 py-2 text-right shrink-0">
                <div className="text-[8px] font-mono font-bold uppercase tracking-[0.16em] text-[#92400E]">
                  Verified Certificate ID
                </div>
                <div className="mt-0.5 text-[11.5px] font-mono font-extrabold text-[#0A1B4D]">
                  {data.docId}
                </div>
              </div>
            </div>

            {/* ROW 2: Title, Recipient Name, Details Pill & Citation */}
            <div className="relative z-10 flex flex-col items-center text-center my-auto py-3 space-y-3">
              <div>
                <h1
                  className="text-[50px] font-bold tracking-[0.04em] text-[#0A1B4D] leading-none"
                  style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                >
                  Certificate
                </h1>
                <div className="mt-2.5 flex items-center justify-center gap-3">
                  <span className="h-[1.5px] w-14 bg-[#C9A227]" />
                  <span className="rounded-full bg-[#0A1B4D] px-4 py-1 text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-[#FDE68A]">
                    Of Internship Completion
                  </span>
                  <span className="h-[1.5px] w-14 bg-[#C9A227]" />
                </div>
              </div>

              <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#64748B] pt-1">
                This certificate is proudly presented to
              </p>

              {/* Sharp solid royal navy name (100% crisp in PDF print!) */}
              <div className="w-full max-w-[660px]">
                <div
                  className="text-[40px] font-bold tracking-[-0.02em] text-[#0A1B4D] leading-tight"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {data.internName || "Intern Full Name"}
                </div>
                <div className="mx-auto mt-1.5 flex items-center justify-center gap-2 max-w-[420px]">
                  <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#C9A227] to-[#C9A227]" />
                  <span className="h-2.5 w-2.5 rotate-45 bg-[#0052FF] border border-[#D4AF37]" />
                  <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#C9A227] to-[#C9A227]" />
                </div>
              </div>

              {data.college && (
                <div className="text-[12.5px] font-semibold text-[#334155]">
                  {data.college}
                  {data.degree ? (
                    <span className="font-normal text-[#64748B]"> • {data.degree}</span>
                  ) : null}
                </div>
              )}

              {/* Crisp Structured Credential Strip */}
              <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-5 py-1.5 text-[11px] font-semibold text-[#0A1B4D]">
                <span className="text-[#0052FF] font-bold">{data.role}</span>
                <span className="text-[#C9A227]">|</span>
                <span>{data.duration}</span>
                <span className="text-[#C9A227]">|</span>
                <span>Remote (WFH)</span>
                <span className="text-[#C9A227]">|</span>
                <span>
                  {formatDisplayDate(data.startDate)} – {formatDisplayDate(data.endDate)}
                </span>
              </div>

              <p className="mx-auto max-w-[700px] text-[13px] leading-[1.68] text-[#334155] pt-0.5">
                for successfully completing the{" "}
                <strong className="text-[#0A1B4D]">Unpaid Remote Internship Program</strong> with{" "}
                <strong className="text-[#0A1B4D]">NexoraLab Technologies</strong>.{" "}
                {data.customNote ||
                  "During this tenure, they demonstrated strong dedication, professionalism, technical proficiency, and consistent delivery on assigned project milestones."}
              </p>
            </div>

            {/* ROW 3: Balanced 2-Column Footer (Date/QR Left • Unified Seal + Signature Right) */}
            <div className="relative z-10 flex items-end justify-between gap-8 pt-4 border-t border-[#E2E8F0]">
              {/* Left: Verification QR + Date */}
              <div className="flex items-center gap-3.5 text-left pb-1.5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white p-1.5">
                  <svg viewBox="0 0 36 36" className="h-full w-full" aria-hidden="true">
                    <rect x="2" y="2" width="10" height="10" fill="#0A1B4D" />
                    <rect x="4" y="4" width="6" height="6" fill="#FFFFFF" />
                    <rect x="5.5" y="5.5" width="3" height="3" fill="#0052FF" />
                    <rect x="24" y="2" width="10" height="10" fill="#0A1B4D" />
                    <rect x="26" y="4" width="6" height="6" fill="#FFFFFF" />
                    <rect x="27.5" y="5.5" width="3" height="3" fill="#0052FF" />
                    <rect x="2" y="24" width="10" height="10" fill="#0A1B4D" />
                    <rect x="4" y="26" width="6" height="6" fill="#FFFFFF" />
                    <rect x="5.5" y="27.5" width="3" height="3" fill="#0052FF" />
                    <rect x="15" y="4" width="3" height="3" fill="#0A1B4D" />
                    <rect x="15" y="10" width="6" height="3" fill="#0052FF" />
                    <rect x="4" y="15" width="6" height="3" fill="#0A1B4D" />
                    <rect x="13" y="15" width="10" height="6" fill="#0A1B4D" />
                    <rect x="26" y="15" width="8" height="3" fill="#0052FF" />
                    <rect x="15" y="24" width="3" height="10" fill="#0A1B4D" />
                    <rect x="21" y="24" width="6" height="3" fill="#0052FF" />
                    <rect x="21" y="30" width="13" height="4" fill="#0A1B4D" />
                    <rect x="30" y="21" width="4" height="6" fill="#C9A227" />
                  </svg>
                </div>
                <div>
                  <div className="text-[13px] font-bold text-[#0A1B4D]">
                    {formatDisplayDate(data.issueDate)}
                  </div>
                  <div className="text-[9.5px] font-mono font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                    Date of Issue
                  </div>
                  <div className="text-[8.5px] font-mono text-[#94A3B8] mt-0.5">
                    {data.docId}
                  </div>
                </div>
              </div>

              {/* Right: Unified Official Seal + Laurel + Authorized Signature */}
              <div className="relative flex flex-col items-center text-center w-[256px] pb-1">
                <div className="relative h-[112px] w-full flex items-center justify-center">
                  {data.showSeal && (
                    <>
                      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-55">
                        <LaurelSealBackdrop />
                      </div>
                      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.44] z-0">
                        <OfficialCompanySeal customSealUrl={data.customSealUrl} size={102} />
                      </div>
                    </>
                  )}
                  {data.showSignature && (
                    <div className="relative z-10 mt-2">
                      <OfficialSignature
                        customSignatureUrl={data.customSignatureUrl}
                        signatoryName={data.signatoryName}
                      />
                    </div>
                  )}
                </div>
                <div className="relative z-10 border-t-[1.5px] border-[#0A1B4D] pt-1.5 w-full">
                  <div className="text-[13px] font-bold text-[#0A1B4D]">
                    {data.signatoryName || "Vikram Sah"}
                  </div>
                  <div className="text-[10px] font-semibold text-[#0052FF]">
                    {data.signatoryTitle || "Founder & Director"}
                  </div>
                  <div className="text-[9px] text-[#64748B]">
                    Authorized Signatory • NexoraLab Technologies
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
