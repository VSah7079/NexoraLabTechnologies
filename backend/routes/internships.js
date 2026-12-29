const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const Submission = require('../models/Submission');
const InternAccount = require('../models/InternAccount');
const { isMongoConnected, readDiskData, writeDiskData } = require('../utils/storage');
const { sanitizeInput } = require('../middleware/security');
const {
  sendOtpVerificationEmail,
  sendPasswordResetOtpEmail,
  sendApplicationReceivedEmail,
  sendProjectSubmittedStudentEmail,
  sendProjectSubmittedAdminEmail,
} = require('../utils/internshipEmails');

const generateOtp = () => String(crypto.randomInt(100000, 999999));
const hashOtp = (otp) => crypto.createHash('sha256').update(String(otp)).digest('hex');
const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes

const JWT_SECRET = process.env.JWT_SECRET || 'nexoralab_super_secret_jwt_key_2026';

const parseField = (message = '', key) => {
  const m = String(message).match(new RegExp(`${key}:\\s*([^|]+)`, 'i'));
  return m ? m[1].trim() : '';
};

const signInternToken = (account) =>
  jwt.sign(
    {
      id: String(account._id || account.id),
      email: account.email,
      name: account.name,
      role: 'intern',
    },
    JWT_SECRET,
    { expiresIn: '30d' }
  );

const verifyInternToken = (req, res, next) => {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Please log in to continue.' });
  }
  try {
    const decoded = jwt.verify(auth.slice(7), JWT_SECRET);
    if (decoded.role !== 'intern') {
      return res.status(403).json({ success: false, message: 'Invalid student session.' });
    }
    req.intern = decoded;
    next();
  } catch {
    return res.status(401).json({ success: false, message: 'Session expired. Please log in again.' });
  }
};

const findAccountByEmail = async (email) => {
  const norm = String(email).trim().toLowerCase();
  if (isMongoConnected()) {
    const doc = await InternAccount.findOne({ email: norm });
    if (doc) return { source: 'mongo', doc };
  }
  const list = readDiskData('intern_accounts') || [];
  const doc = list.find((a) => a.email === norm);
  if (doc) return { source: 'disk', doc, list };
  return null;
};

const findAccountById = async (id) => {
  if (isMongoConnected()) {
    try {
      const doc = await InternAccount.findById(id).lean();
      if (doc) return doc;
    } catch {
      // Fallback to disk if not ObjectId
    }
  }
  const list = readDiskData('intern_accounts') || [];
  return list.find((a) => String(a._id || a.id) === String(id)) || null;
};

const findSubmissionByToken = async (token) => {
  if (!token || typeof token !== 'string' || token.length < 10) return null;
  if (isMongoConnected()) {
    const doc = await Submission.findOne({ portalToken: token, type: 'career' });
    if (doc) return { source: 'mongo', doc };
  }
  const list = readDiskData('submissions') || [];
  const idx = list.findIndex((i) => i.portalToken === token && i.type === 'career');
  if (idx !== -1) return { source: 'disk', list, idx, doc: list[idx] };
  return null;
};

const buildPublicPortalPayload = (doc) => {
  const meta = doc.internshipMeta || {};
  return {
    id: String(doc._id || doc.id || ''),
    portalToken: doc.portalToken || '',
    name: doc.name,
    email: doc.email,
    phone: doc.phone ? `${doc.countryCode || '+91'} ${doc.phone}` : '',
    college: meta.college || parseField(doc.message, 'College/Institute'),
    degree: meta.degree || parseField(doc.message, 'Degree & Year'),
    cityState: meta.cityState || parseField(doc.message, 'City/State'),
    availability: meta.availability || parseField(doc.message, 'Availability'),
    experience: doc.experience || '',
    portfolioUrl: doc.portfolioUrl || '',
    linkedinUrl: meta.linkedinUrl || parseField(doc.message, 'LinkedIn'),
    resumeUrl: doc.resumeUrl || '',
    motivation: meta.note || parseField(doc.message, 'Note'),
    unpaidAck: /YES/i.test(parseField(doc.message, 'Unpaid Policy Acknowledged')) || Boolean(meta.unpaidAck),
    role: meta.role || doc.roleApplied || 'Intern',
    duration: meta.duration || parseField(doc.message, 'Duration') || '2 Months (8 Weeks)',
    startDate: meta.startDate || '',
    endDate: meta.endDate || '',
    offerId: meta.offerId || '',
    customNote: meta.customNote || '',
    stage:
      meta.stage ||
      (doc.status === 'converted'
        ? 'certified'
        : doc.status === 'contacted'
        ? 'accepted'
        : 'new'),
    submittedAt: doc.createdAt,
    acceptedAt: meta.acceptedAt || null,
    project: meta.project || null,
    certificate: meta.certificate || null,
    signatoryName: meta.signatoryName || 'Vikram Sah',
    signatoryTitle: meta.signatoryTitle || 'Founder & Director',
  };
};

// ===== STUDENT AUTH ROUTES =====

// POST /api/internships/auth/register
router.post(
  '/auth/register',
  [
    body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Enter your full name.'),
    body('email').trim().isEmail().withMessage('Enter a valid email address.').normalizeEmail(),
    body('phone').trim().isLength({ min: 7, max: 20 }).withMessage('Enter a valid phone / WhatsApp number.'),
    body('password').isLength({ min: 6, max: 100 }).withMessage('Password must be at least 6 characters.'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: errors.array()[0].msg });
    }
    try {
      const name = sanitizeInput(req.body.name);
      const email = String(req.body.email).trim().toLowerCase();
      const phone = sanitizeInput(req.body.phone);
      const passwordHash = await bcrypt.hash(req.body.password, 10);
      const otp = generateOtp();
      const otpHash = hashOtp(otp);
      const otpExpiresAt = new Date(Date.now() + OTP_TTL_MS);

      const existing = await findAccountByEmail(email);
      if (existing && existing.doc.isVerified !== false) {
        return res.status(409).json({
          success: false,
          message: 'An account with this email is already verified. Please log in instead.',
        });
      }

      if (existing) {
        // Refresh unverified pending account with new details + fresh OTP
        if (existing.source === 'mongo') {
          existing.doc.name = name;
          existing.doc.phone = phone;
          existing.doc.passwordHash = passwordHash;
          existing.doc.isVerified = false;
          existing.doc.otpHash = otpHash;
          existing.doc.otpExpiresAt = otpExpiresAt;
          existing.doc.otpAttempts = 0;
          await existing.doc.save();
        } else {
          existing.doc.name = name;
          existing.doc.phone = phone;
          existing.doc.passwordHash = passwordHash;
          existing.doc.isVerified = false;
          existing.doc.otpHash = otpHash;
          existing.doc.otpExpiresAt = otpExpiresAt.toISOString();
          existing.doc.otpAttempts = 0;
          writeDiskData('intern_accounts', existing.list);
        }
      } else if (isMongoConnected()) {
        await InternAccount.create({
          name,
          email,
          phone,
          passwordHash,
          isVerified: false,
          otpHash,
          otpExpiresAt,
          otpAttempts: 0,
        });
      } else {
        const list = readDiskData('intern_accounts') || [];
        list.unshift({
          _id: `int_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          name,
          email,
          phone,
          passwordHash,
          isVerified: false,
          otpHash,
          otpExpiresAt: otpExpiresAt.toISOString(),
          otpAttempts: 0,
          createdAt: new Date().toISOString(),
        });
        writeDiskData('intern_accounts', list);
      }

      const emailResult = await sendOtpVerificationEmail({ name, email, otp });
      if (!emailResult.sent) {
        return res.status(500).json({
          success: false,
          message: `Could not send OTP email (${emailResult.reason || 'SMTP error'}). Please try again.`,
        });
      }

      return res.status(200).json({
        success: true,
        requiresOtp: true,
        email,
        message: `A 6-digit OTP has been sent to ${email}. Please enter it to verify your account.`,
      });
    } catch (err) {
      console.error('Intern register error:', err.message);
      return res.status(500).json({ success: false, message: 'Registration failed. Please try again.' });
    }
  }
);

// POST /api/internships/auth/login
router.post(
  '/auth/login',
  [
    body('email').trim().isEmail().withMessage('Enter a valid email address.').normalizeEmail(),
    body('password').notEmpty().withMessage('Password is required.'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: errors.array()[0].msg });
    }
    try {
      const found = await findAccountByEmail(req.body.email);
      if (!found) {
        return res.status(401).json({
          success: false,
          message: 'No account found with this email. Please register first.',
        });
      }
      const match = await bcrypt.compare(req.body.password, found.doc.passwordHash);
      if (!match) {
        return res.status(401).json({
          success: false,
          message: 'Incorrect password. Please try again.',
        });
      }

      if (found.doc.isVerified === false) {
        const otp = generateOtp();
        const otpHash = hashOtp(otp);
        const otpExpiresAt = new Date(Date.now() + OTP_TTL_MS);
        if (found.source === 'mongo') {
          found.doc.otpHash = otpHash;
          found.doc.otpExpiresAt = otpExpiresAt;
          found.doc.otpAttempts = 0;
          await found.doc.save();
        } else {
          found.doc.otpHash = otpHash;
          found.doc.otpExpiresAt = otpExpiresAt.toISOString();
          found.doc.otpAttempts = 0;
          writeDiskData('intern_accounts', found.list);
        }
        await sendOtpVerificationEmail({ name: found.doc.name, email: found.doc.email, otp });
        return res.json({
          success: true,
          requiresOtp: true,
          email: found.doc.email,
          message: `Your email is not verified yet. We sent a fresh 6-digit OTP to ${found.doc.email}.`,
        });
      }

      const token = signInternToken(found.doc);
      return res.json({
        success: true,
        message: 'Logged in successfully!',
        token,
        student: {
          id: String(found.doc._id || found.doc.id),
          name: found.doc.name,
          email: found.doc.email,
          phone: found.doc.phone || '',
        },
      });
    } catch (err) {
      console.error('Intern login error:', err.message);
      return res.status(500).json({ success: false, message: 'Login failed. Please try again.' });
    }
  }
);

// POST /api/internships/auth/verify-otp
router.post(
  '/auth/verify-otp',
  [
    body('email').trim().isEmail().withMessage('Valid email required.').normalizeEmail(),
    body('otp').trim().matches(/^\d{6}$/).withMessage('Enter the 6-digit numeric OTP.'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: errors.array()[0].msg });
    }
    try {
      const found = await findAccountByEmail(req.body.email);
      if (!found) {
        return res.status(404).json({ success: false, message: 'Account not found. Please register again.' });
      }
      const doc = found.doc;
      if (!doc.otpHash || !doc.otpExpiresAt) {
        return res.status(400).json({ success: false, message: 'No active OTP found. Please click Resend OTP.' });
      }
      if ((doc.otpAttempts || 0) >= 5) {
        return res.status(429).json({
          success: false,
          message: 'Too many wrong attempts. Please click Resend OTP to get a new code.',
        });
      }
      if (new Date(doc.otpExpiresAt).getTime() < Date.now()) {
        return res.status(400).json({
          success: false,
          message: 'OTP has expired. Please click Resend OTP.',
        });
      }

      const candidateHash = hashOtp(req.body.otp);
      if (candidateHash !== doc.otpHash) {
        if (found.source === 'mongo') {
          doc.otpAttempts = (doc.otpAttempts || 0) + 1;
          await doc.save();
        } else {
          doc.otpAttempts = (doc.otpAttempts || 0) + 1;
          writeDiskData('intern_accounts', found.list);
        }
        return res.status(400).json({
          success: false,
          message: `Invalid OTP. ${Math.max(0, 5 - (doc.otpAttempts || 0))} attempts remaining.`,
        });
      }

      // Mark account verified and clear OTP fields
      if (found.source === 'mongo') {
        doc.isVerified = true;
        doc.otpHash = null;
        doc.otpExpiresAt = null;
        doc.otpAttempts = 0;
        await doc.save();
      } else {
        doc.isVerified = true;
        doc.otpHash = null;
        doc.otpExpiresAt = null;
        doc.otpAttempts = 0;
        writeDiskData('intern_accounts', found.list);
      }

      const token = signInternToken(doc);
      return res.json({
        success: true,
        message: 'Email verified successfully!',
        token,
        student: {
          id: String(doc._id || doc.id),
          name: doc.name,
          email: doc.email,
          phone: doc.phone || '',
        },
      });
    } catch (err) {
      console.error('OTP verify error:', err.message);
      return res.status(500).json({ success: false, message: 'Verification failed. Please try again.' });
    }
  }
);

// POST /api/internships/auth/resend-otp
router.post(
  '/auth/resend-otp',
  [body('email').trim().isEmail().withMessage('Valid email required.').normalizeEmail()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: errors.array()[0].msg });
    }
    try {
      const found = await findAccountByEmail(req.body.email);
      if (!found) {
        return res.status(404).json({ success: false, message: 'Account not found. Please register first.' });
      }
      if (found.doc.isVerified === true) {
        return res.status(400).json({ success: false, message: 'Email is already verified. Please log in.' });
      }
      const otp = generateOtp();
      const otpHash = hashOtp(otp);
      const otpExpiresAt = new Date(Date.now() + OTP_TTL_MS);

      if (found.source === 'mongo') {
        found.doc.otpHash = otpHash;
        found.doc.otpExpiresAt = otpExpiresAt;
        found.doc.otpAttempts = 0;
        await found.doc.save();
      } else {
        found.doc.otpHash = otpHash;
        found.doc.otpExpiresAt = otpExpiresAt.toISOString();
        found.doc.otpAttempts = 0;
        writeDiskData('intern_accounts', found.list);
      }

      const emailResult = await sendOtpVerificationEmail({
        name: found.doc.name,
        email: found.doc.email,
        otp,
      });
      if (!emailResult.sent) {
        return res.status(500).json({
          success: false,
          message: `Could not resend OTP (${emailResult.reason || 'SMTP error'}).`,
        });
      }

      return res.json({
        success: true,
        message: `A new 6-digit OTP has been sent to ${found.doc.email}.`,
      });
    } catch (err) {
      console.error('OTP resend error:', err.message);
      return res.status(500).json({ success: false, message: 'Failed to resend OTP.' });
    }
  }
);

// POST /api/internships/auth/forgot-password (sends 6-digit reset OTP to email)
router.post(
  '/auth/forgot-password',
  [body('email').trim().isEmail().withMessage('Enter a valid email address.').normalizeEmail()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: errors.array()[0].msg });
    }
    try {
      const found = await findAccountByEmail(req.body.email);
      if (!found) {
        return res.status(404).json({
          success: false,
          message: 'No student account found with this email. Please check the email or register first.',
        });
      }

      const otp = generateOtp();
      const otpHash = hashOtp(otp);
      const otpExpiresAt = new Date(Date.now() + OTP_TTL_MS);

      if (found.source === 'mongo') {
        found.doc.resetOtpHash = otpHash;
        found.doc.resetOtpExpiresAt = otpExpiresAt;
        found.doc.resetOtpAttempts = 0;
        await found.doc.save();
      } else {
        found.doc.resetOtpHash = otpHash;
        found.doc.resetOtpExpiresAt = otpExpiresAt.toISOString();
        found.doc.resetOtpAttempts = 0;
        writeDiskData('intern_accounts', found.list);
      }

      const emailResult = await sendPasswordResetOtpEmail({
        name: found.doc.name,
        email: found.doc.email,
        otp,
      });
      if (!emailResult.sent) {
        return res.status(500).json({
          success: false,
          message: `Could not send password reset OTP (${emailResult.reason || 'SMTP error'}).`,
        });
      }

      return res.json({
        success: true,
        email: found.doc.email,
        message: `A 6-digit password reset OTP has been sent to ${found.doc.email}.`,
      });
    } catch (err) {
      console.error('Forgot password error:', err.message);
      return res.status(500).json({ success: false, message: 'Failed to process password reset request.' });
    }
  }
);

// POST /api/internships/auth/reset-password (verifies reset OTP & sets new password)
router.post(
  '/auth/reset-password',
  [
    body('email').trim().isEmail().withMessage('Enter a valid email address.').normalizeEmail(),
    body('otp')
      .trim()
      .matches(/^\d{6}$/)
      .withMessage('Enter the 6-digit OTP sent to your email.'),
    body('newPassword')
      .isLength({ min: 6 })
      .withMessage('New password must be at least 6 characters.'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: errors.array()[0].msg });
    }
    try {
      const found = await findAccountByEmail(req.body.email);
      if (!found) {
        return res.status(404).json({
          success: false,
          message: 'Account not found. Please request a new OTP.',
        });
      }

      const { resetOtpHash, resetOtpExpiresAt, resetOtpAttempts = 0 } = found.doc;
      if (!resetOtpHash || !resetOtpExpiresAt) {
        return res.status(400).json({
          success: false,
          message: 'No active reset OTP found. Please request a new password reset OTP.',
        });
      }

      if (resetOtpAttempts >= 5) {
        return res.status(429).json({
          success: false,
          message: 'Too many invalid attempts. Please request a new password reset OTP.',
        });
      }

      if (new Date(resetOtpExpiresAt).getTime() < Date.now()) {
        return res.status(400).json({
          success: false,
          message: 'This OTP has expired. Please click "Resend OTP" to get a fresh one.',
        });
      }

      const incomingHash = hashOtp(req.body.otp);
      const valid =
        incomingHash.length === resetOtpHash.length &&
        crypto.timingSafeEqual(Buffer.from(incomingHash), Buffer.from(resetOtpHash));

      if (!valid) {
        if (found.source === 'mongo') {
          found.doc.resetOtpAttempts = resetOtpAttempts + 1;
          await found.doc.save();
        } else {
          found.doc.resetOtpAttempts = resetOtpAttempts + 1;
          writeDiskData('intern_accounts', found.list);
        }
        const left = Math.max(0, 5 - (resetOtpAttempts + 1));
        return res.status(400).json({
          success: false,
          message: `Incorrect OTP. ${left} attempt${left === 1 ? '' : 's'} remaining.`,
        });
      }

      const newHash = await bcrypt.hash(req.body.newPassword, 10);
      if (found.source === 'mongo') {
        found.doc.passwordHash = newHash;
        found.doc.isVerified = true;
        found.doc.resetOtpHash = null;
        found.doc.resetOtpExpiresAt = null;
        found.doc.resetOtpAttempts = 0;
        await found.doc.save();
      } else {
        found.doc.passwordHash = newHash;
        found.doc.isVerified = true;
        found.doc.resetOtpHash = null;
        found.doc.resetOtpExpiresAt = null;
        found.doc.resetOtpAttempts = 0;
        writeDiskData('intern_accounts', found.list);
      }

      return res.json({
        success: true,
        message: 'Password reset successful! You can now log in with your new password.',
      });
    } catch (err) {
      console.error('Reset password error:', err.message);
      return res.status(500).json({ success: false, message: 'Failed to reset password.' });
    }
  }
);

// GET /api/internships/auth/me (returns student profile + ALL their internship applications)
router.get('/auth/me', verifyInternToken, async (req, res) => {
  try {
    const account = await findAccountById(req.intern.id);
    const email = (account?.email || req.intern.email || '').toLowerCase();
    const id = String(account?._id || account?.id || req.intern.id);

    let apps = [];
    if (isMongoConnected()) {
      apps = await Submission.find({
        type: 'career',
        $or: [{ internAccountId: id }, { email }],
      })
        .sort({ createdAt: -1 })
        .lean();
    } else {
      const list = readDiskData('submissions') || [];
      apps = list
        .filter(
          (i) =>
            i.type === 'career' &&
            (String(i.internAccountId || '') === id ||
              String(i.email || '').toLowerCase() === email)
        )
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return res.json({
      success: true,
      student: {
        id,
        name: account?.name || req.intern.name,
        email,
        phone: account?.phone || '',
      },
      applications: apps.map(buildPublicPortalPayload),
    });
  } catch (err) {
    console.error('Intern me error:', err.message);
    return res.status(500).json({ success: false, message: 'Failed to load student profile.' });
  }
});

// POST /api/internships/apply (Protected — links application to logged-in intern account)
router.post(
  '/apply',
  verifyInternToken,
  [
    body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Full name is required.'),
    body('email').trim().isEmail().withMessage('Valid email is required.').normalizeEmail(),
    body('roleApplied').trim().notEmpty().withMessage('Role is required.').isLength({ max: 150 }),
    body('resumeUrl')
      .trim()
      .notEmpty()
      .withMessage('Resume upload is mandatory. Please upload your CV (PDF, DOC, or DOCX).'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: errors.array()[0].msg });
    }
    try {
      const portalToken = crypto.randomBytes(12).toString('hex');
      const {
        name,
        email,
        phone = '',
        countryCode = '+91',
        roleApplied,
        experience = '',
        portfolioUrl = '',
        resumeUrl = '',
        message = '',
        college = '',
        degree = '',
        cityState = '',
        duration = '2 Months (8 Weeks)',
        availability = 'Immediate',
        linkedinUrl = '',
        note = '',
      } = req.body;

      const payload = {
        type: 'career',
        internAccountId: String(req.intern.id),
        portalToken,
        name: sanitizeInput(name),
        email: String(email || req.intern.email).trim().toLowerCase(),
        phone: sanitizeInput(phone),
        countryCode: sanitizeInput(countryCode),
        roleApplied: sanitizeInput(roleApplied),
        experience: sanitizeInput(experience),
        portfolioUrl: sanitizeInput(portfolioUrl),
        resumeUrl: sanitizeInput(resumeUrl),
        message: sanitizeInput(message),
        internshipMeta: {
          stage: 'new',
          role: sanitizeInput(roleApplied),
          college: sanitizeInput(college),
          degree: sanitizeInput(degree),
          cityState: sanitizeInput(cityState),
          duration: sanitizeInput(duration),
          availability: sanitizeInput(availability),
          linkedinUrl: sanitizeInput(linkedinUrl),
          note: sanitizeInput(note),
          unpaidAck: true,
        },
        status: 'new',
        ipAddress: sanitizeInput(String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '')),
        userAgent: sanitizeInput(String(req.headers['user-agent'] || '').slice(0, 300)),
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      let saved;
      if (isMongoConnected()) {
        saved = await Submission.create(payload);
      } else {
        const list = readDiskData('submissions') || [];
        saved = { _id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`, ...payload };
        list.unshift(saved);
        writeDiskData('submissions', list);
      }

      const baseUrl = (process.env.FRONTEND_URL || 'https://nexoralabtechnologies.com').replace(/\/+$/, '');
      const portalUrl = `${baseUrl}/internship-portal/${portalToken}`;
      sendApplicationReceivedEmail({ name: payload.name, email: payload.email, role: payload.roleApplied, portalUrl }).catch(() => {});

      return res.status(201).json({
        success: true,
        message: 'Internship application submitted successfully!',
        data: buildPublicPortalPayload(saved),
        portalUrl,
      });
    } catch (err) {
      console.error('Protected internship apply error:', err.message);
      return res.status(500).json({ success: false, message: 'Failed to submit internship application.' });
    }
  }
);

// ===== PUBLIC TOKEN PORTAL ROUTES (Used by email button links) =====

// Public: GET /api/internships/portal/:token
router.get('/portal/:token', async (req, res) => {
  try {
    const found = await findSubmissionByToken(req.params.token);
    if (!found) {
      return res.status(404).json({
        success: false,
        message: 'Internship portal link not found or invalid.',
      });
    }
    return res.json({
      success: true,
      data: buildPublicPortalPayload(found.doc),
    });
  } catch (err) {
    console.error('Portal fetch error:', err.message);
    return res.status(500).json({ success: false, message: 'Failed to load internship portal.' });
  }
});

// Public: POST /api/internships/portal/:token/submit-project
router.post(
  '/portal/:token/submit-project',
  [
    body('githubUrl')
      .trim()
      .notEmpty()
      .withMessage('Please provide your GitHub repository or Google Drive submission link.')
      .isLength({ max: 500 }),
    body('liveUrl').optional().trim().isLength({ max: 500 }),
    body('submissionNotes').optional().trim().isLength({ max: 2000 }),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: errors.array()[0].msg });
    }

    try {
      const found = await findSubmissionByToken(req.params.token);
      if (!found) {
        return res.status(404).json({ success: false, message: 'Internship portal not found.' });
      }

      const { doc } = found;
      const meta = { ...(doc.internshipMeta || {}) };
      const project = { ...(meta.project || {}) };

      if (!project.title) {
        return res.status(400).json({
          success: false,
          message: 'No project has been assigned to your internship yet.',
        });
      }

      const githubUrl = sanitizeInput(req.body.githubUrl);
      const liveUrl = sanitizeInput(req.body.liveUrl || '');
      const submissionNotes = sanitizeInput(req.body.submissionNotes || '');

      project.githubUrl = githubUrl;
      project.liveUrl = liveUrl;
      project.submissionNotes = submissionNotes;
      project.submittedAt = new Date().toISOString();
      project.submissionStatus = 'submitted';

      meta.project = project;
      if (meta.stage !== 'certified') meta.stage = 'project_submitted';

      if (found.source === 'mongo') {
        doc.internshipMeta = meta;
        doc.markModified('internshipMeta');
        doc.notes.push({
          text: `Project submitted by intern: ${project.title} (${githubUrl})`,
          author: 'Intern Portal',
          createdAt: new Date(),
        });
        await doc.save();
      } else {
        found.list[found.idx].internshipMeta = meta;
        found.list[found.idx].updatedAt = new Date().toISOString();
        found.list[found.idx].notes = [
          ...(found.list[found.idx].notes || []),
          {
            text: `Project submitted by intern: ${project.title} (${githubUrl})`,
            author: 'Intern Portal',
            createdAt: new Date().toISOString(),
          },
        ];
        writeDiskData('submissions', found.list);
      }

      const baseUrl = (req.body.portalBaseUrl || process.env.FRONTEND_URL || 'https://nexoralabtechnologies.com').replace(/\/+$/, '');
      const portalUrl = `${baseUrl}/internship-portal/${req.params.token}`;

      const [studentMail, adminMail] = await Promise.all([
        sendProjectSubmittedStudentEmail({
          name: doc.name,
          email: doc.email,
          role: meta.role || doc.roleApplied || 'Intern',
          projectTitle: project.title,
          githubUrl,
          liveUrl,
          portalUrl,
        }),
        sendProjectSubmittedAdminEmail({
          name: doc.name,
          email: doc.email,
          phone: doc.phone ? `${doc.countryCode || '+91'} ${doc.phone}` : '',
          role: meta.role || doc.roleApplied || 'Intern',
          projectTitle: project.title,
          githubUrl,
          liveUrl,
          submissionNotes,
        }),
      ]);

      return res.json({
        success: true,
        message: 'Project submitted successfully! Confirmation sent.',
        data: buildPublicPortalPayload(found.source === 'mongo' ? doc : found.list[found.idx]),
        emailResult: studentMail,
        adminEmailResult: adminMail,
      });
    } catch (err) {
      console.error('Project submission error:', err.message);
      return res.status(500).json({ success: false, message: 'Failed to submit project.' });
    }
  }
);

module.exports = { router, parseField };
