const { createTransporter } = require('./email');

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const formatPrettyDate = (val) => {
  if (!val) return '—';
  const d = new Date(val);
  if (Number.isNaN(d.getTime())) return String(val);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

const isSmtpConfigured = () => {
  const user = (process.env.EMAIL_USER || '').trim();
  const pass = (process.env.EMAIL_PASS || '').trim();
  return Boolean(user && pass);
};

const sendEmailSafe = async ({ to, subject, html }) => {
  if (!isSmtpConfigured()) {
    return {
      sent: false,
      reason: 'SMTP not configured (add EMAIL_USER & EMAIL_PASS in backend/.env)',
    };
  }
  try {
    const transporter = createTransporter();
    const from =
      process.env.EMAIL_FROM ||
      `NexoraLab Technologies <${process.env.EMAIL_USER}>`;
    await transporter.sendMail({ from, to, subject, html });
    return { sent: true };
  } catch (err) {
    console.error('[Internship Email Error]', err.message);
    return { sent: false, reason: err.message };
  }
};

const emailShell = ({ badge, heading, subheading, bodyHtml }) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0;padding:24px 12px;background:#F4F7FF;font-family:'Segoe UI',Arial,sans-serif;color:#0A1B4D;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #DCE5F5;box-shadow:0 12px 32px rgba(10,27,77,0.08);">
    <tr>
      <td style="height:6px;background:linear-gradient(90deg,#0A1B4D 0%,#0052FF 52%,#5B2EFF 100%);font-size:0;line-height:0;">&nbsp;</td>
    </tr>
    <tr>
      <td style="height:2px;background:#D4AF37;font-size:0;line-height:0;">&nbsp;</td>
    </tr>
    <tr>
      <td style="background:#0A1B4D;padding:28px 32px;color:#ffffff;">
        <div style="display:inline-block;padding:4px 12px;border-radius:999px;background:rgba(253,230,138,0.16);border:1px solid rgba(253,230,138,0.45);color:#FDE68A;font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;margin-bottom:12px;">
          ${escapeHtml(badge)}
        </div>
        <h1 style="margin:0;font-size:24px;line-height:1.25;font-weight:800;color:#ffffff;">
          ${escapeHtml(heading)}
        </h1>
        <p style="margin:8px 0 0;font-size:13px;color:#CBD5E1;">
          ${escapeHtml(subheading)}
        </p>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 32px;font-size:14px;line-height:1.68;color:#1E293B;">
        ${bodyHtml}
      </td>
    </tr>
    <tr>
      <td style="background:#F2F6FC;border-top:1px solid #DCE5F5;padding:18px 32px;text-align:center;font-size:11.5px;color:#64748B;">
        <div style="font-weight:700;color:#0A1B4D;margin-bottom:4px;">NexoraLab Technologies — Innovate • Build • Elevate</div>
        <div>Siwan, Bihar 841226, India • +91 63617 02571 • nexoralabtechnologies@gmail.com</div>
        <div style="margin-top:4px;"><a href="https://nexoralabtechnologies.com" style="color:#0052FF;text-decoration:none;">nexoralabtechnologies.com</a></div>
      </td>
    </tr>
  </table>
</body>
</html>`;

const detailRow = (label, value, highlight = false) => `
  <tr>
    <td style="padding:9px 14px;background:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:700;color:#0A1B4D;width:38%;">${escapeHtml(label)}</td>
    <td style="padding:9px 14px;border-bottom:1px solid #E2E8F0;font-size:12.5px;color:${highlight ? '#0052FF' : '#1E293B'};font-weight:${highlight ? '700' : '500'};">${escapeHtml(value || '—')}</td>
  </tr>`;

// 0. Email OTP Verification Email
const sendOtpVerificationEmail = ({ name, email, otp }) => {
  const spaced = String(otp).split('').join(' ');
  return sendEmailSafe({
    to: email,
    subject: `${otp} is your NexoraLab Verification OTP`,
    html: emailShell({
      badge: 'Email Verification OTP',
      heading: 'Verify Your Email Address',
      subheading: 'NexoraLab Technologies — Student Internship Portal',
      bodyHtml: `
        <p style="margin-top:0;">Hello <strong>${escapeHtml(name || 'Student')}</strong>,</p>
        <p>Use the 6-digit verification code (OTP) below to verify your email and activate your NexoraLab Internship account:</p>
        <div style="margin:24px 0;text-align:center;">
          <div style="display:inline-block;padding:16px 32px;border-radius:14px;background:#EEF4FF;border:2px dashed #0052FF;font-family:'Courier New',monospace;font-size:32px;font-weight:800;letter-spacing:0.18em;color:#0A1B4D;">
            ${escapeHtml(spaced)}
          </div>
        </div>
        <p style="text-align:center;font-size:12.5px;color:#B45309;font-weight:700;">⏱ This OTP is valid for 10 minutes only.</p>
        <p style="font-size:12px;color:#64748B;">Do not share this OTP with anyone. If you did not try to register on NexoraLab Technologies, you can safely ignore this email.</p>
      `,
    }),
  });
};

// 1. Application Received Acknowledgement Email
const sendApplicationReceivedEmail = ({ name, email, role, portalUrl }) =>
  sendEmailSafe({
    to: email,
    subject: `Application Received — ${role} | NexoraLab Technologies`,
    html: emailShell({
      badge: 'Application Received',
      heading: 'Thank you for applying!',
      subheading: 'NexoraLab Technologies — 2026 Remote Internship Program',
      bodyHtml: `
        <p style="margin-top:0;">Dear <strong>${escapeHtml(name)}</strong>,</p>
        <p>We have successfully received your application for the <strong>Unpaid Remote Internship</strong> role of <strong style="color:#0052FF;">${escapeHtml(role)}</strong>.</p>
        <p>Our team reviews every application carefully and will update you on your email and WhatsApp within <strong>24–48 working hours</strong>.</p>
        <div style="margin:24px 0;text-align:center;">
          <a href="${escapeHtml(portalUrl)}" style="display:inline-block;background:#0052FF;color:#ffffff;text-decoration:none;padding:12px 26px;border-radius:10px;font-size:13.5px;font-weight:700;">Track Application Status →</a>
        </div>
        <p style="font-size:12px;color:#64748B;">Please keep your tracking link safe. Once selected, your official Offer Letter, project tasks, and Completion Certificate will all be available there.</p>
      `,
    }),
  });

// 2. Congratulations & Offer Letter Email
const sendInternshipAcceptedEmail = ({
  name,
  email,
  phone,
  college,
  degree,
  cityState,
  role,
  duration,
  startDate,
  endDate,
  offerId,
  portalUrl,
  customNote,
}) =>
  sendEmailSafe({
    to: email,
    subject: `🎉 Congratulations! Internship Offer Letter — ${role} (${offerId})`,
    html: emailShell({
      badge: 'Selected • Official Offer Letter',
      heading: `Congratulations, ${name}!`,
      subheading: `You have been selected for the ${role} Remote Internship at NexoraLab Technologies`,
      bodyHtml: `
        <p style="margin-top:0;">Dear <strong>${escapeHtml(name)}</strong>,</p>
        <p><strong>Congratulations!</strong> We are delighted to inform you that your application has been <strong>accepted</strong> for the <strong style="color:#0052FF;">${escapeHtml(role)}</strong> position in the <strong>2026 Remote Internship Cohort</strong> at <strong>NexoraLab Technologies</strong>.</p>
        <p>Here is a complete summary of your official offer details:</p>

        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin:18px 0;border:1px solid #CBD5E1;border-radius:10px;overflow:hidden;border-collapse:collapse;">
          ${detailRow('Offer Reference ID', offerId, true)}
          ${detailRow('Candidate Name', name)}
          ${detailRow('Role / Domain', role, true)}
          ${detailRow('College / Institute', college || '—')}
          ${detailRow('Degree & Year', degree || '—')}
          ${detailRow('City / State', cityState || '—')}
          ${detailRow('Email & Phone', `${email}${phone ? ' • ' + phone : ''}`)}
          ${detailRow('Work Mode', '100% Remote (Work From Home)')}
          ${detailRow('Duration', duration)}
          ${detailRow('Tenure', `${formatPrettyDate(startDate)} to ${formatPrettyDate(endDate)}`)}
          ${detailRow('Stipend Policy', 'Unpaid (Learning Program • Zero Fee)')}
          ${detailRow('Certificate', 'Verified Completion Certificate + LoR (top performers)')}
        </table>

        ${customNote ? `<div style="margin:16px 0;padding:12px 16px;border-left:4px solid #0052FF;background:#EEF4FF;border-radius:6px;font-size:13px;">${escapeHtml(customNote)}</div>` : ''}

        <div style="margin:26px 0;text-align:center;">
          <a href="${escapeHtml(portalUrl)}" style="display:inline-block;background:linear-gradient(90deg,#0052FF 0%,#5B2EFF 100%);color:#ffffff;text-decoration:none;padding:14px 30px;border-radius:10px;font-size:14px;font-weight:700;">View &amp; Download Offer Letter (PDF) →</a>
        </div>

        <p style="font-size:12.5px;color:#475569;"><strong>Next Steps:</strong></p>
        <ol style="font-size:12.5px;color:#334155;padding-left:18px;margin-top:6px;">
          <li>Open your personal Intern Portal using the button above and save/print your signed <strong>Offer Letter PDF</strong> (with Company Seal &amp; Signature).</li>
          <li>Reply to this email or WhatsApp us on <strong>+91 63617 02571</strong> to confirm your acceptance.</li>
          <li>Your internship project task will be assigned shortly via email &amp; your portal.</li>
        </ol>
      `,
    }),
  });

// 3. Project Assignment Email
const sendProjectAssignedEmail = ({
  name,
  email,
  role,
  projectTitle,
  projectDescription,
  deliverables,
  deadline,
  refUrl,
  pdfUrl,
  pdfName,
  portalUrl,
}) =>
  sendEmailSafe({
    to: email,
    subject: `📌 Project Assigned: ${projectTitle} — NexoraLab Internship`,
    html: emailShell({
      badge: 'Project Assigned',
      heading: 'Your Internship Project Is Ready!',
      subheading: `${role} • Remote Cohort 2026`,
      bodyHtml: `
        <p style="margin-top:0;">Dear <strong>${escapeHtml(name)}</strong>,</p>
        <p>Your assigned internship project has been published on your personal NexoraLab Intern Portal. Please review the details below and submit your completed work before the deadline.</p>

        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin:18px 0;border:1px solid #CBD5E1;border-radius:10px;overflow:hidden;border-collapse:collapse;">
          ${detailRow('Project Title', projectTitle, true)}
          ${detailRow('Role', role)}
          ${detailRow('Submission Deadline', formatPrettyDate(deadline))}
          ${refUrl ? detailRow('Reference / Assets Link', refUrl) : ''}
          ${pdfUrl ? detailRow('Project Brief PDF', pdfName || 'Attached PDF Document', true) : ''}
        </table>

        ${pdfUrl ? `
        <div style="margin:14px 0;text-align:center;">
          <a href="${escapeHtml(pdfUrl)}" style="display:inline-block;background:#EEF4FF;color:#0052FF;border:1px solid #0052FF;text-decoration:none;padding:10px 22px;border-radius:8px;font-size:13px;font-weight:700;">📄 Download Project Brief (PDF)</a>
        </div>` : ''}

        <div style="padding:14px 16px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;margin:14px 0;">
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:#0052FF;margin-bottom:6px;">Project Brief</div>
          <p style="margin:0;font-size:13px;white-space:pre-line;">${escapeHtml(projectDescription)}</p>
        </div>

        ${deliverables ? `
        <div style="padding:14px 16px;background:#FFFDF5;border:1px solid #FDE68A;border-radius:10px;margin:14px 0;">
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:#92400E;margin-bottom:6px;">Expected Deliverables</div>
          <p style="margin:0;font-size:13px;white-space:pre-line;">${escapeHtml(deliverables)}</p>
        </div>` : ''}

        <div style="margin:26px 0;text-align:center;">
          <a href="${escapeHtml(portalUrl)}" style="display:inline-block;background:#0052FF;color:#ffffff;text-decoration:none;padding:13px 28px;border-radius:10px;font-size:14px;font-weight:700;">Open Portal &amp; Submit Project →</a>
        </div>
        <p style="font-size:12px;color:#64748B;">Once your project is submitted and reviewed, your verified <strong>Completion Certificate</strong> will be unlocked for instant download inside the same portal.</p>
      `,
    }),
  });

// 4. Student Project Submission Confirmation Email
const sendProjectSubmittedStudentEmail = ({
  name,
  email,
  role,
  projectTitle,
  githubUrl,
  liveUrl,
  portalUrl,
}) =>
  sendEmailSafe({
    to: email,
    subject: `✅ Project Submission Received — ${projectTitle} | NexoraLab`,
    html: emailShell({
      badge: 'Project Submitted',
      heading: 'Great job! Submission Received',
      subheading: 'Our mentors will review your work shortly',
      bodyHtml: `
        <p style="margin-top:0;">Dear <strong>${escapeHtml(name)}</strong>,</p>
        <p>We have successfully received your project submission for <strong>${escapeHtml(projectTitle)}</strong> (<strong>${escapeHtml(role)}</strong>).</p>
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin:16px 0;border:1px solid #CBD5E1;border-radius:10px;overflow:hidden;border-collapse:collapse;">
          ${detailRow('Submitted By', name)}
          ${detailRow('Project', projectTitle, true)}
          ${detailRow('Repository / Drive Link', githubUrl)}
          ${liveUrl ? detailRow('Live Demo Link', liveUrl) : ''}
        </table>
        <p>Our team will review your project deliverables and notify you by email as soon as your verified <strong>Certificate of Completion</strong> is generated and ready for download.</p>
        <div style="margin:22px 0;text-align:center;">
          <a href="${escapeHtml(portalUrl)}" style="display:inline-block;background:#0A1B4D;color:#ffffff;text-decoration:none;padding:12px 26px;border-radius:10px;font-size:13.5px;font-weight:700;">View Your Intern Portal →</a>
        </div>
      `,
    }),
  });

// 5. Admin Alert Email on Project Submission
const sendProjectSubmittedAdminEmail = ({
  name,
  email,
  phone,
  role,
  projectTitle,
  githubUrl,
  liveUrl,
  submissionNotes,
}) => {
  const adminTo = process.env.ADMIN_NOTIFY_EMAIL || process.env.EMAIL_USER || 'nexoralabtechnologies@gmail.com';
  return sendEmailSafe({
    to: adminTo,
    subject: `New Project Submission: ${name} (${role})`,
    html: emailShell({
      badge: 'Admin Notification',
      heading: 'Intern Submitted a Project',
      subheading: `${name} • ${role}`,
      bodyHtml: `
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin:10px 0 18px;border:1px solid #CBD5E1;border-radius:10px;overflow:hidden;border-collapse:collapse;">
          ${detailRow('Intern Name', name, true)}
          ${detailRow('Email / Phone', `${email}${phone ? ' • ' + phone : ''}`)}
          ${detailRow('Role', role)}
          ${detailRow('Project', projectTitle, true)}
          ${detailRow('GitHub / Drive URL', githubUrl)}
          ${liveUrl ? detailRow('Live Demo URL', liveUrl) : ''}
          ${submissionNotes ? detailRow('Notes', submissionNotes) : ''}
        </table>
        <p style="font-size:13px;">Open <strong>Admin Panel → Internships &amp; Certs</strong> to review the links and issue their verified Completion Certificate.</p>
      `,
    }),
  });
};

// 6. Certificate Ready & Download Email
const sendCertificateReadyEmail = ({
  name,
  email,
  role,
  duration,
  startDate,
  endDate,
  certId,
  issueDate,
  portalUrl,
}) =>
  sendEmailSafe({
    to: email,
    subject: `🎓 Your Verified Certificate is Ready! — ${certId} | NexoraLab`,
    html: emailShell({
      badge: 'Verified Certificate Ready',
      heading: `Well done, ${name}!`,
      subheading: 'Your Internship Completion Certificate is now unlocked for download',
      bodyHtml: `
        <p style="margin-top:0;">Dear <strong>${escapeHtml(name)}</strong>,</p>
        <p><strong>Congratulations on completing your internship!</strong> We are proud to award you the official verified <strong>Certificate of Internship Completion</strong> from <strong>NexoraLab Technologies</strong>.</p>

        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin:18px 0;border:1px solid #D4AF37;border-radius:10px;overflow:hidden;border-collapse:collapse;">
          ${detailRow('Certificate ID', certId, true)}
          ${detailRow('Issued To', name)}
          ${detailRow('Role Completed', role, true)}
          ${detailRow('Duration', duration)}
          ${detailRow('Tenure', `${formatPrettyDate(startDate)} to ${formatPrettyDate(endDate)}`)}
          ${detailRow('Date of Issue', formatPrettyDate(issueDate))}
        </table>

        <div style="margin:26px 0;text-align:center;">
          <a href="${escapeHtml(portalUrl)}" style="display:inline-block;background:linear-gradient(90deg,#0A1B4D 0%,#0052FF 55%,#5B2EFF 100%);color:#ffffff;text-decoration:none;padding:14px 30px;border-radius:10px;font-size:14px;font-weight:700;">View &amp; Download Certificate (PDF) →</a>
        </div>

        <p style="font-size:12.5px;color:#475569;">Feel free to share your achievement on <strong>LinkedIn</strong> and tag <strong>NexoraLab Technologies</strong>. Wishing you every success ahead in your career!</p>
      `,
    }),
  });

// 0b. Password Reset OTP Email
const sendPasswordResetOtpEmail = ({ name, email, otp }) => {
  const spaced = String(otp).split('').join(' ');
  return sendEmailSafe({
    to: email,
    subject: `${otp} is your NexoraLab Password Reset OTP`,
    html: emailShell({
      badge: 'Password Reset Request',
      heading: 'Reset Your Student Portal Password',
      subheading: 'NexoraLab Technologies — Account Security',
      bodyHtml: `
        <p style="margin-top:0;">Hello <strong>${escapeHtml(name || 'Student')}</strong>,</p>
        <p>We received a request to reset the password for your NexoraLab Student Internship account. Enter the 6-digit OTP below to set a new password:</p>
        <div style="margin:24px 0;text-align:center;">
          <div style="display:inline-block;padding:16px 32px;border-radius:14px;background:#FFF7ED;border:2px dashed #EA580C;font-family:'Courier New',monospace;font-size:32px;font-weight:800;letter-spacing:0.18em;color:#0A1B4D;">
            ${escapeHtml(spaced)}
          </div>
        </div>
        <p style="text-align:center;font-size:12.5px;color:#B45309;font-weight:700;">⏱ This reset OTP is valid for 10 minutes only.</p>
        <p style="font-size:12px;color:#64748B;">If you did not request a password reset, you can safely ignore this email — your account password remains unchanged.</p>
      `,
    }),
  });
};

module.exports = {
  isSmtpConfigured,
  sendOtpVerificationEmail,
  sendPasswordResetOtpEmail,
  sendApplicationReceivedEmail,
  sendInternshipAcceptedEmail,
  sendProjectAssignedEmail,
  sendProjectSubmittedStudentEmail,
  sendProjectSubmittedAdminEmail,
  sendCertificateReadyEmail,
};
