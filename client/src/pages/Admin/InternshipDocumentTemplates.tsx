import React from "react";
import nexoraLogo from "@/assets/logo/NexoraIcon.png";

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
        <path
          id="nx-seal-top-arc"
          d="M 28,110 A 82,82 0 1,1 192,110"
          fill="none"
        />
        <path
          id="nx-seal-bottom-arc"
          d="M 192,110 A 82,82 0 1,1 28,110"
          fill="none"
        />
      </defs>

      {/* Outer rings */}
      <circle
        cx="110"
        cy="110"
        r="104"
        fill="rgba(0, 82, 255, 0.04)"
        stroke="#1E3A8A"
        strokeWidth="3.5"
      />
      <circle
        cx="110"
        cy="110"
        r="96"
        fill="none"
        stroke="#1E3A8A"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <circle
        cx="110"
        cy="110"
        r="65"
        fill="none"
        stroke="#1E3A8A"
        strokeWidth="2"
      />

      {/* Curved company name */}
      <text
        fill="#1E3A8A"
        fontSize="14.5"
        fontWeight="800"
        letterSpacing="2.2"
        fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
      >
        <textPath href="#nx-seal-top-arc" startOffset="50%" textAnchor="middle">
          NEXORALAB TECHNOLOGIES
        </textPath>
      </text>

      {/* Curved HQ text */}
      <text
        fill="#1E3A8A"
        fontSize="12"
        fontWeight="700"
        letterSpacing="2.1"
        fontFamily="'JetBrains Mono', monospace"
      >
        <textPath href="#nx-seal-bottom-arc" startOffset="50%" textAnchor="middle">
          SIWAN • BIHAR • INDIA
        </textPath>
      </text>

      {/* Side separator stars */}
      <text x="20" y="115" fill="#1E3A8A" fontSize="14" fontWeight="bold" textAnchor="middle">
        ★
      </text>
      <text x="200" y="115" fill="#1E3A8A" fontSize="14" fontWeight="bold" textAnchor="middle">
        ★
      </text>

      {/* Center verified stamp */}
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
      className="relative mx-auto flex flex-col justify-between bg-white text-[#0A0F1F] shadow-xl overflow-hidden"
      style={{
        width: "210mm",
        minHeight: "297mm",
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      }}
    >
      {/* Top brand bar */}
      <div
        className="h-3 w-full shrink-0"
        style={{
          background: "linear-gradient(90deg, #00B8FF 0%, #0052FF 48%, #5B2EFF 100%)",
        }}
      />

      {/* Subtle watermark */}
      <img
        src={nexoraLogo}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] opacity-[0.035] select-none"
      />

      {/* Content */}
      <div className="relative z-10 flex-1 px-12 pt-9 pb-8 flex flex-col">
        {/* Letterhead Header */}
        <div className="flex items-start justify-between gap-6 border-b-2 border-[#0A0F1F] pb-5">
          <div className="flex items-center gap-3.5">
            <img src={nexoraLogo} alt="NexoraLab Logo" className="h-12 w-12 object-contain" />
            <div>
              <div
                className="text-[22px] font-extrabold tracking-tight text-[#0A0F1F] leading-none"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                NEXORALAB <span className="text-[#0052FF]">TECHNOLOGIES</span>
              </div>
              <div className="mt-1 text-[10px] font-mono uppercase tracking-[0.16em] text-[#64748B]">
                Software Engineering • AI Automation • Digital Growth
              </div>
            </div>
          </div>

          <div className="text-right text-[10.5px] leading-relaxed text-[#475569]">
            <div className="font-bold text-[#0A0F1F]">Siwan, Bihar 841226, India</div>
            <div>nexoralabtechnologies.com</div>
            <div>nexoralabtechnologies@gmail.com</div>
            <div>+91 63617 02571</div>
          </div>
        </div>

        {/* Title Pill & Ref/Date */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="text-[11.5px] leading-relaxed text-[#334155]">
            <div>
              <span className="font-bold text-[#0A0F1F]">Ref No:</span>{" "}
              <span className="font-mono font-semibold text-[#0052FF]">{data.docId}</span>
            </div>
            <div>
              <span className="font-bold text-[#0A0F1F]">Date:</span>{" "}
              {formatDisplayDate(data.issueDate)}
            </div>
          </div>

          <span
            className="rounded-full px-4 py-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-white"
            style={{ background: "linear-gradient(90deg, #0052FF 0%, #5B2EFF 100%)" }}
          >
            Internship Offer Letter
          </span>
        </div>

        {/* Recipient Block */}
        <div className="mt-6 rounded-xl border border-[#DCE5F5] bg-[#F8FAFC] px-5 py-3.5 text-[12px] leading-relaxed">
          <div className="text-[10px] font-mono font-semibold uppercase tracking-[0.12em] text-[#64748B]">
            To,
          </div>
          <div className="text-[15px] font-bold text-[#0A0F1F]">{data.internName || "Intern Name"}</div>
          <div className="text-[#334155]">
            {data.college || "College / Institute"}
            {data.degree ? ` • ${data.degree}` : ""}
          </div>
          <div className="text-[#475569]">
            {[data.cityState, data.email, data.phone].filter(Boolean).join(" | ")}
          </div>
        </div>

        {/* Subject */}
        <div className="mt-6 text-[13px] font-bold text-[#0A0F1F] underline underline-offset-4 decoration-[#0052FF]/50">
          Subject: Offer of Unpaid Remote Internship — {data.role}
        </div>

        {/* Body */}
        <div className="mt-5 space-y-3.5 text-[12.5px] leading-[1.7] text-[#1E293B]">
          <p>
            Dear <strong>{data.internName || "Candidate"}</strong>,
          </p>

          <p>
            Congratulations! We are pleased to offer you an{" "}
            <strong>Unpaid Remote Internship</strong> position as{" "}
            <strong className="text-[#0052FF]">{data.role}</strong> with{" "}
            <strong>NexoraLab Technologies</strong>. We were impressed by your enthusiasm to
            learn and believe you will gain valuable hands-on industry exposure with our team.
          </p>

          {/* Terms Table */}
          <div className="my-4 overflow-hidden rounded-xl border border-[#CBD5E1]">
            <table className="w-full text-[12px]">
              <tbody className="divide-y divide-[#E2E8F0]">
                <tr>
                  <td className="w-44 bg-[#F1F5F9] px-4 py-2 font-semibold text-[#0A0F1F]">Position / Role</td>
                  <td className="px-4 py-2 font-semibold text-[#0052FF]">{data.role}</td>
                </tr>
                <tr>
                  <td className="bg-[#F1F5F9] px-4 py-2 font-semibold text-[#0A0F1F]">Work Mode</td>
                  <td className="px-4 py-2">100% Remote (Work From Home)</td>
                </tr>
                <tr>
                  <td className="bg-[#F1F5F9] px-4 py-2 font-semibold text-[#0A0F1F]">Internship Duration</td>
                  <td className="px-4 py-2">
                    <strong>{data.duration}</strong> ({formatDisplayDate(data.startDate)} to{" "}
                    {formatDisplayDate(data.endDate)})
                  </td>
                </tr>
                <tr>
                  <td className="bg-[#F1F5F9] px-4 py-2 font-semibold text-[#0A0F1F]">Stipend / Fee</td>
                  <td className="px-4 py-2">
                    <strong>Unpaid</strong> (Learning-focused program • Zero registration fee)
                  </td>
                </tr>
                <tr>
                  <td className="bg-[#F1F5F9] px-4 py-2 font-semibold text-[#0A0F1F]">Recognition</td>
                  <td className="px-4 py-2">
                    Verified Completion Certificate &amp; Letter of Recommendation (for top performers)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            During this internship, you will work on guided practical assignments, collaborate
            remotely with mentors, and adhere to project timelines, confidentiality standards,
            and professional communication guidelines of NexoraLab Technologies.
          </p>

          {data.customNote && (
            <p className="rounded-lg border-l-4 border-[#0052FF] bg-[#EEF4FF]/60 px-4 py-2.5 text-[12px] text-[#1E293B]">
              {data.customNote}
            </p>
          )}

          <p>
            Upon successful completion of your assigned project(s) and tenure, you will be
            awarded a verified <strong>Internship Completion Certificate</strong> carrying your
            unique credential ID. Please acknowledge this offer by replying to our official email
            or WhatsApp onboarding message.
          </p>

          <p className="pt-1">
            We warmly welcome you to <strong>NexoraLab Technologies</strong> and wish you a
            productive learning journey ahead!
          </p>
        </div>

        {/* Signature & Official Seal Row */}
        <div className="mt-auto pt-10 flex items-end justify-between gap-6">
          <div className="relative space-y-1">
            <div className="text-[11px] font-medium text-[#475569] mb-2">
              For <strong className="text-[#0A0F1F]">NexoraLab Technologies</strong>,
            </div>

            <div className="relative flex items-end gap-4">
              <div>
                {data.showSignature && (
                  <OfficialSignature
                    customSignatureUrl={data.customSignatureUrl}
                    signatoryName={data.signatoryName}
                  />
                )}
                <div className="mt-1 border-t border-[#0A0F1F] pt-1.5 w-48">
                  <div className="text-[13px] font-bold text-[#0A0F1F]">
                    {data.signatoryName || "Vikram Sah"}
                  </div>
                  <div className="text-[10.5px] font-medium text-[#475569]">
                    {data.signatoryTitle || "Founder & Director"}
                  </div>
                </div>
              </div>

              {data.showSeal && (
                <div className="-ml-6 -mb-3">
                  <OfficialCompanySeal customSealUrl={data.customSealUrl} size={118} />
                </div>
              )}
            </div>
          </div>

          {/* Intern Acceptance Box */}
          <div className="w-52 rounded-xl border border-dashed border-[#94A3B8] p-3.5 text-[10.5px] text-[#475569] space-y-6">
            <div className="font-mono font-semibold uppercase tracking-[0.1em] text-[#0A0F1F]">
              Candidate Acceptance
            </div>
            <div className="border-t border-[#CBD5E1] pt-1.5 flex justify-between">
              <span>Signature</span>
              <span>Date</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <div className="relative z-10 border-t border-[#DCE5F5] bg-[#F2F6FC] px-12 py-3 flex items-center justify-between text-[9.5px] font-mono text-[#64748B]">
        <span>DOC ID: {data.docId} • COMPUTER-GENERATED OFFICIAL OFFER LETTER</span>
        <span>NEXORALABTECHNOLOGIES.COM</span>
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

            {/* Subtle background watermark */}
            <img
              src={nexoraLogo}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] opacity-[0.04] select-none"
            />

            {/* ROW 1: Header (Logo + Brand left, Verified Credential ID right) */}
            <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#DCE5F5] bg-white p-1.5 shadow-sm">
                  <img
                    src={nexoraLogo}
                    alt="NexoraLab Logo"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <div
                    className="text-[20px] font-extrabold tracking-tight text-[#0A1B4D] leading-none"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    NEXORALAB <span className="text-[#0052FF]">TECHNOLOGIES</span>
                  </div>
                  <div className="mt-1 text-[9.5px] font-mono font-semibold uppercase tracking-[0.16em] text-[#64748B]">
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

            {/* ROW 3: Perfectly Balanced 3-Column Footer (Date / Seal+Laurel / Signature) */}
            <div className="relative z-10 grid grid-cols-3 items-end gap-6 pt-3 border-t border-[#E2E8F0]">
              {/* Left: Verification QR + Date */}
              <div className="flex items-center gap-3 text-left pb-1">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white p-1">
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
                  <div className="text-[12.5px] font-bold text-[#0A1B4D]">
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

              {/* Center: Laurel Wreath + Official Company Seal */}
              <div className="relative flex items-center justify-center h-[112px] -mt-3">
                {data.showSeal && (
                  <>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <LaurelSealBackdrop />
                    </div>
                    <div className="relative z-10">
                      <OfficialCompanySeal customSealUrl={data.customSealUrl} size={102} />
                    </div>
                  </>
                )}
              </div>

              {/* Right: Signature Block */}
              <div className="flex flex-col items-end text-right pb-1">
                {data.showSignature && (
                  <div className="-mb-1">
                    <OfficialSignature
                      customSignatureUrl={data.customSignatureUrl}
                      signatoryName={data.signatoryName}
                    />
                  </div>
                )}
                <div className="border-t-[1.5px] border-[#0A1B4D] pt-1.5 w-52">
                  <div className="text-[13px] font-bold text-[#0A1B4D]">
                    {data.signatoryName || "Vikram Sah"}
                  </div>
                  <div className="text-[10px] font-semibold text-[#0052FF]">
                    {data.signatoryTitle || "Founder & Director"}
                  </div>
                  <div className="text-[9px] text-[#64748B]">NexoraLab Technologies</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
