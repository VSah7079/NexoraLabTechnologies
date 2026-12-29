const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { body, param, validationResult } = require('express-validator');
const Submission = require('../models/Submission');
const ContentItem = require('../models/ContentItem');
const Setting = require('../models/Setting');
const AdminUser = require('../models/AdminUser');
const { isMongoConnected, readDiskData, writeDiskData, defaultSettings } = require('../utils/storage');

const JWT_SECRET = process.env.JWT_SECRET || 'nexoralab_super_secret_jwt_key_2026';

// Middleware for Admin Token Verification
const verifyAdminToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ success: false, message: 'Authorization token required.' });
  }

  const token = authHeader.startsWith('Bearer ') ? authHeader.substring(7) : authHeader;

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.role !== 'admin' && decoded.role !== 'superadmin') {
      return res.status(403).json({ success: false, message: 'Access denied: Admin role required.' });
    }
    req.admin = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired admin session token.',
      error: process.env.NODE_ENV === 'production' ? undefined : err.message,
    });
  }
};

// 1. Admin Login (Supports ID + Password, Email + Password, Master Passkey, or PIN)
router.post(
  '/login',
  [
    body('id').optional().isString().trim().escape().isLength({ max: 100 }),
    body('username').optional().isString().trim().escape().isLength({ max: 100 }),
    body('email').optional().isString().trim().escape().isLength({ max: 100 }),
    body('password').optional().isString().isLength({ max: 128 }),
    body('passkey').optional().isString().isLength({ max: 128 }),
    body('pin').optional().isString().isLength({ max: 64 }),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const { id, username, email, password, passkey, pin } = req.body;

      const inputId = (id || username || email || '').trim().toLowerCase();
      const inputPassword = (password || '').trim();
      const inputKey = (passkey || pin || '').trim();

      if (!inputPassword && !inputKey) {
        return res.status(400).json({
          success: false,
          message: 'Password or Passkey is required.',
        });
      }

      let authenticatedAdmin = null;

      // A. Check ID & Password in MongoDB AdminUser collection
      if (isMongoConnected() && inputId && inputPassword) {
        try {
          const foundUser = await AdminUser.findOne({
            $or: [{ username: inputId }, { email: inputId }],
            isActive: true,
          });

          if (foundUser) {
            const isMatch = await foundUser.matchPassword(inputPassword);
            if (isMatch) {
              foundUser.lastLogin = new Date();
              await foundUser.save();
              authenticatedAdmin = {
                id: foundUser._id.toString(),
                username: foundUser.username,
                email: foundUser.email,
                name: foundUser.name,
                role: foundUser.role,
              };
            }
          }
        } catch (err) {
          console.warn('MongoDB AdminUser lookup warning:', err.message);
        }
      }

      // B. Check Passkey or Master Admin Credentials
      if (!authenticatedAdmin) {
        let storedPasskeyHash = '';
        const masterPass = process.env.ADMIN_PASSWORD || 'Admin@Nexora2026';
        const masterPasskey = process.env.ADMIN_PASSKEY || 'NexoraAdmin@2026';

        if (isMongoConnected()) {
          try {
            const settingDoc = await Setting.findOne();
            if (settingDoc && settingDoc.adminPasskeyHash) {
              storedPasskeyHash = settingDoc.adminPasskeyHash;
            }
          } catch (e) {
            console.warn('Could not read settings doc:', e.message);
          }
        }

        let isPasskeyValid = false;
        if (inputKey) {
          if (storedPasskeyHash) {
            if (storedPasskeyHash.startsWith('$2a$') || storedPasskeyHash.startsWith('$2b$')) {
              isPasskeyValid = await bcrypt.compare(inputKey, storedPasskeyHash);
            } else {
              isPasskeyValid = inputKey === storedPasskeyHash;
            }
          }
          if (!isPasskeyValid) {
            isPasskeyValid = inputKey === masterPasskey || inputKey === masterPass;
          }
        }

        let isPasswordValid = false;
        if (inputPassword) {
          isPasswordValid = inputPassword === masterPass || inputPassword === masterPasskey;
        }

        const allowedRootUsernames = [
          '',
          'admin',
          'admin@nexoralab.in',
          'nexoralab',
          'nexora',
          'nexoralabtechnologies@gmail.com',
        ];

        const isIdValid = allowedRootUsernames.includes(inputId);

        if ((isPasskeyValid || isPasswordValid) && isIdValid) {
          authenticatedAdmin = {
            id: 'nexora_admin_root',
            username: inputId || 'admin',
            email: 'admin@nexoralab.in',
            name: 'NexoraLab Principal Admin',
            role: 'superadmin',
          };
        }
      }

      if (!authenticatedAdmin) {
        return res.status(401).json({
          success: false,
          message: 'Invalid Admin credentials. Access denied.',
        });
      }

      const token = jwt.sign(
        {
          id: authenticatedAdmin.id,
          username: authenticatedAdmin.username,
          email: authenticatedAdmin.email,
          role: authenticatedAdmin.role || 'admin',
        },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      res.json({
        success: true,
        message: 'Admin authentication successful! Welcome to NexoraLab Command Center.',
        token,
        admin: {
          ...authenticatedAdmin,
          authenticatedAt: new Date(),
        },
      });
    } catch (error) {
      console.error('Admin login error:', error);
      res.status(500).json({ success: false, message: 'Login server error.', error: error.message });
    }
  }
);

// 2. Admin Dashboard Stats
router.get('/dashboard-stats', verifyAdminToken, async (req, res) => {
  try {
    let submissions = [];

    if (isMongoConnected()) {
      submissions = await Submission.find().sort({ createdAt: -1 });
    } else {
      submissions = readDiskData('submissions');
    }

    const total = submissions.length;
    const quotes = submissions.filter((s) => s.type === 'quote');
    const contacts = submissions.filter((s) => s.type === 'contact');
    const meetings = submissions.filter((s) => s.type === 'meeting');
    const brochures = submissions.filter((s) => s.type === 'brochure');
    const careers = submissions.filter((s) => s.type === 'career');

    const newSubmissions = submissions.filter((s) => s.status === 'new').length;
    const contacted = submissions.filter((s) => s.status === 'contacted').length;
    const converted = submissions.filter((s) => s.status === 'converted').length;

    // Estimate total potential deal value
    const highValueQuotes = quotes.filter((q) => q.budget && (q.budget.includes('$15,000') || q.budget.includes('$35,000') || q.budget.includes('Enterprise'))).length;

    let allContent = [];
    if (isMongoConnected()) {
      allContent = await ContentItem.find();
    } else {
      allContent = readDiskData('content');
    }

    const servicesCount = allContent.filter((c) => c.type === 'services' || c.type === 'service').length;
    const productsCount = allContent.filter((c) => c.type === 'products' || c.type === 'product').length;
    const portfolioCount = allContent.filter((c) => c.type === 'portfolio').length;
    const insightsCount = allContent.filter((c) => c.type === 'insights' || c.type === 'insight').length;
    const testimonialsCount = allContent.filter((c) => c.type === 'testimonials' || c.type === 'testimonial').length;
    const faqsCount = allContent.filter((c) => c.type === 'faqs' || c.type === 'faq').length;
    const sectionsCount = allContent.filter((c) => c.type === 'sections' || c.type === 'section').length;

    res.json({
      success: true,
      stats: {
        totalSubmissions: total,
        newLeads: newSubmissions,
        quotesCount: quotes.length,
        contactsCount: contacts.length,
        meetingsCount: meetings.length,
        brochureCount: brochures.length,
        careersCount: careers.length,
        contactedCount: contacted,
        convertedCount: converted,
        highValueQuotes,
        cms: {
          services: servicesCount,
          products: productsCount,
          portfolio: portfolioCount,
          insights: insightsCount,
          testimonials: testimonialsCount,
          faqs: faqsCount,
          sections: sectionsCount,
          totalCmsItems: allContent.length,
        },
      },
      recentActivity: submissions.slice(0, 10),
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch dashboard stats.', error: error.message });
  }
});

// 3. Get Submissions (Filtered by type, status, search)
router.get('/submissions', verifyAdminToken, async (req, res) => {
  try {
    const { type, status, search, page = 1, limit = 50 } = req.query;

    let items = [];

    if (isMongoConnected()) {
      const query = {};
      if (type && type !== 'all') query.type = type;
      if (status && status !== 'all') query.status = status;
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
          { phone: { $regex: search, $options: 'i' } },
          { company: { $regex: search, $options: 'i' } },
          { service: { $regex: search, $options: 'i' } },
          { roleApplied: { $regex: search, $options: 'i' } },
        ];
      }
      items = await Submission.find(query).sort({ createdAt: -1 });
    } else {
      items = readDiskData('submissions');
      if (type && type !== 'all') {
        items = items.filter((i) => i.type === type);
      }
      if (status && status !== 'all') {
        items = items.filter((i) => i.status === status);
      }
      if (search) {
        const q = search.toLowerCase();
        items = items.filter(
          (i) =>
            (i.name && i.name.toLowerCase().includes(q)) ||
            (i.email && i.email.toLowerCase().includes(q)) ||
            (i.phone && i.phone.toLowerCase().includes(q)) ||
            (i.company && i.company.toLowerCase().includes(q)) ||
            (i.service && i.service.toLowerCase().includes(q))
        );
      }
    }

    const total = items.length;
    const startIndex = (page - 1) * limit;
    const paginatedItems = items.slice(startIndex, startIndex + Number(limit));

    res.json({
      success: true,
      total,
      page: Number(page),
      limit: Number(limit),
      submissions: paginatedItems,
    });
  } catch (error) {
    console.error('Error fetching submissions:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch submissions.', error: error.message });
  }
});

// 4. Update Submission Status & Priority
router.patch('/submissions/:id/status', verifyAdminToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, priority } = req.body;

    if (isMongoConnected()) {
      const updated = await Submission.findByIdAndUpdate(
        id,
        {
          ...(status && { status }),
          ...(priority && { priority }),
          updatedAt: new Date(),
        },
        { new: true }
      );
      if (updated) {
        return res.json({ success: true, message: 'Status updated successfully.', data: updated });
      }
    }

    // Disk fallback
    const items = readDiskData('submissions');
    const idx = items.findIndex((i) => (i._id && i._id.toString() === id) || i.id === id);
    if (idx !== -1) {
      if (status) items[idx].status = status;
      if (priority) items[idx].priority = priority;
      items[idx].updatedAt = new Date();
      writeDiskData('submissions', items);
      return res.json({ success: true, message: 'Status updated successfully.', data: items[idx] });
    }

    res.status(404).json({ success: false, message: 'Submission not found.' });
  } catch (error) {
    console.error('Error updating status:', error);
    res.status(500).json({ success: false, message: 'Failed to update status.', error: error.message });
  }
});

// 5. Add Internal Team Note to Submission
router.post('/submissions/:id/notes', verifyAdminToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { text, author } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ success: false, message: 'Note text is required.' });
    }

    const noteItem = {
      text: text.trim(),
      author: author || req.admin.username || 'Admin',
      createdAt: new Date(),
    };

    if (isMongoConnected()) {
      const updated = await Submission.findByIdAndUpdate(
        id,
        {
          $push: { notes: noteItem },
          updatedAt: new Date(),
        },
        { new: true }
      );
      if (updated) {
        return res.json({ success: true, message: 'Note added successfully.', data: updated });
      }
    }

    // Disk fallback
    const items = readDiskData('submissions');
    const idx = items.findIndex((i) => (i._id && i._id.toString() === id) || i.id === id);
    if (idx !== -1) {
      if (!items[idx].notes) items[idx].notes = [];
      items[idx].notes.push(noteItem);
      items[idx].updatedAt = new Date();
      writeDiskData('submissions', items);
      return res.json({ success: true, message: 'Note added successfully.', data: items[idx] });
    }

    res.status(404).json({ success: false, message: 'Submission not found.' });
  } catch (error) {
    console.error('Error adding note:', error);
    res.status(500).json({ success: false, message: 'Failed to add note.', error: error.message });
  }
});

// 6. Delete Submission
router.delete('/submissions/:id', verifyAdminToken, async (req, res) => {
  try {
    const { id } = req.params;

    if (isMongoConnected()) {
      await Submission.findByIdAndDelete(id);
    }

    // Disk fallback
    const items = readDiskData('submissions');
    const filtered = items.filter((i) => i._id !== id && i.id !== id);
    writeDiskData('submissions', filtered);

    res.json({ success: true, message: 'Submission deleted successfully.' });
  } catch (error) {
    console.error('Error deleting submission:', error);
    res.status(500).json({ success: false, message: 'Failed to delete submission.', error: error.message });
  }
});

// 7. CMS Content Management (Services, Products, Portfolio, Insights)
router.get('/content/:type', verifyAdminToken, async (req, res) => {
  try {
    const { type } = req.params;
    const typeVariants = [type, type.endsWith('s') ? type.slice(0, -1) : type + 's'];
    let items = [];

    if (isMongoConnected()) {
      items = await ContentItem.find({ type: { $in: typeVariants } }).sort({ order: 1, createdAt: -1 });
    } else {
      const allContent = readDiskData('content');
      items = allContent.filter((c) => typeVariants.includes(c.type));
    }

    res.json({ success: true, type, count: items.length, items });
  } catch (error) {
    console.error(`Error fetching CMS content for ${req.params.type}:`, error);
    res.status(500).json({ success: false, message: 'Failed to fetch content.', error: error.message });
  }
});

router.post('/content/:type', verifyAdminToken, async (req, res) => {
  try {
    const { type } = req.params;
    const body = req.body;

    const payload = {
      ...body,
      type,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    if (isMongoConnected()) {
      const doc = new ContentItem(payload);
      const saved = await doc.save();
      return res.status(201).json({ success: true, message: `${type} created successfully.`, item: saved });
    }

    // Disk fallback
    const allContent = readDiskData('content');
    const id = 'cms_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6);
    const diskItem = { _id: id, id, ...payload };
    allContent.unshift(diskItem);
    writeDiskData('content', allContent);

    res.status(201).json({ success: true, message: `${type} item created successfully.`, item: diskItem });
  } catch (error) {
    console.error('Error creating content item:', error);
    res.status(500).json({ success: false, message: 'Failed to create content item.', error: error.message });
  }
});

router.put('/content/:type/:id', verifyAdminToken, async (req, res) => {
  try {
    const { type, id } = req.params;
    const updates = req.body;

    if (isMongoConnected()) {
      const updated = await ContentItem.findByIdAndUpdate(
        id,
        { ...updates, updatedAt: new Date() },
        { new: true }
      );
      if (updated) {
        return res.json({ success: true, message: `${type} updated successfully.`, item: updated });
      }
    }

    // Disk fallback
    const allContent = readDiskData('content');
    const idx = allContent.findIndex((c) => (c._id && c._id.toString() === id) || c.id === id);
    if (idx !== -1) {
      allContent[idx] = { ...allContent[idx], ...updates, updatedAt: new Date() };
      writeDiskData('content', allContent);
      return res.json({ success: true, message: `${type} updated successfully.`, item: allContent[idx] });
    }

    res.status(404).json({ success: false, message: 'Item not found.' });
  } catch (error) {
    console.error('Error updating content item:', error);
    res.status(500).json({ success: false, message: 'Failed to update content item.', error: error.message });
  }
});

router.delete('/content/:type/:id', verifyAdminToken, async (req, res) => {
  try {
    const { id, type } = req.params;

    if (isMongoConnected()) {
      await ContentItem.findByIdAndDelete(id);
    }

    const allContent = readDiskData('content');
    const filtered = allContent.filter((c) => c._id !== id && c.id !== id);
    writeDiskData('content', filtered);

    res.json({ success: true, message: `${type} item deleted successfully.` });
  } catch (error) {
    console.error('Error deleting content item:', error);
    res.status(500).json({ success: false, message: 'Failed to delete content item.', error: error.message });
  }
});

// 8. Site Settings & Admin Security Config
router.get('/settings', verifyAdminToken, async (req, res) => {
  try {
    let settings = { ...defaultSettings };

    if (isMongoConnected()) {
      const doc = await Setting.findOne();
      if (doc) {
        settings = { ...defaultSettings, ...doc.toObject() };
      }
    } else {
      const diskSettings = readDiskData('settings');
      if (diskSettings && diskSettings[0]) {
        settings = { ...defaultSettings, ...diskSettings[0] };
      }
    }

    // Do not expose raw passkey
    const safeSettings = {
      ...settings,
      hasCustomPasskey: !!settings.adminPasskeyHash,
    };
    delete safeSettings.adminPasskeyHash;

    res.json({ success: true, settings: safeSettings });
  } catch (error) {
    console.error('Error fetching settings:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch settings.', error: error.message });
  }
});

router.put('/settings', verifyAdminToken, async (req, res) => {
  try {
    const updates = { ...req.body };

    // If an admin is updating the passkey, hash it securely
    if (updates.adminPasskey && updates.adminPasskey.trim().length >= 6) {
      const salt = await bcrypt.genSalt(10);
      updates.adminPasskeyHash = await bcrypt.hash(updates.adminPasskey.trim(), salt);
      delete updates.adminPasskey;
    }

    if (isMongoConnected()) {
      let doc = await Setting.findOne();
      if (!doc) {
        doc = new Setting(updates);
      } else {
        Object.assign(doc, updates);
        doc.updatedAt = new Date();
      }
      const saved = await doc.save();
      const safeResponse = saved.toObject();
      delete safeResponse.adminPasskeyHash;
      return res.json({ success: true, message: 'Site settings updated successfully!', settings: safeResponse });
    }

    // Disk fallback
    const diskSettings = [updates];
    writeDiskData('settings', diskSettings);

    const safeUpdates = { ...updates };
    delete safeUpdates.adminPasskey;
    delete safeUpdates.adminPasskeyHash;
    res.json({ success: true, message: 'Site settings updated successfully!', settings: safeUpdates });
  } catch (error) {
    console.error('Error updating settings:', error);
    res.status(500).json({ success: false, message: 'Failed to update settings.', error: error.message });
  }
});

// 8b. Dedicated SEO Settings Management
router.get('/seo', verifyAdminToken, async (req, res) => {
  try {
    let settings = defaultSettings;

    if (isMongoConnected()) {
      const doc = await Setting.findOne();
      if (doc && doc.seo) {
        settings = doc;
      }
    } else {
      const diskSettings = readDiskData('settings');
      if (diskSettings && diskSettings[0] && diskSettings[0].seo) {
        settings = diskSettings[0];
      }
    }

    const seoData = settings.seo || defaultSettings.seo;
    res.json({ success: true, seo: seoData });
  } catch (error) {
    console.error('Error fetching SEO settings:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch SEO settings.', error: error.message });
  }
});

router.put('/seo', verifyAdminToken, async (req, res) => {
  try {
    const { seo } = req.body;
    if (!seo) {
      return res.status(400).json({ success: false, message: 'SEO data is required.' });
    }

    if (isMongoConnected()) {
      let doc = await Setting.findOne();
      if (!doc) {
        doc = new Setting({ ...defaultSettings, seo });
      } else {
        doc.seo = seo;
        doc.updatedAt = new Date();
      }
      await doc.save();
      return res.json({ success: true, message: 'SEO settings saved successfully across website & search crawlers!', seo: doc.seo });
    }

    // Disk fallback
    const diskSettings = readDiskData('settings');
    if (!diskSettings || diskSettings.length === 0) {
      writeDiskData('settings', [{ ...defaultSettings, seo }]);
    } else {
      diskSettings[0].seo = seo;
      diskSettings[0].updatedAt = new Date();
      writeDiskData('settings', diskSettings);
    }

    res.json({ success: true, message: 'SEO settings saved successfully across website & search crawlers!', seo });
  } catch (error) {
    console.error('Error updating SEO settings:', error);
    res.status(500).json({ success: false, message: 'Failed to update SEO settings.', error: error.message });
  }
});

// AI-Powered SEO Generator for any page
router.post('/seo/generate-ai', verifyAdminToken, async (req, res) => {
  try {
    const { pageName, route, category, currentTitle, currentDescription } = req.body;
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

    let generated = null;

    if (GEMINI_API_KEY) {
      try {
        const prompt = `You are a Principal SEO Specialist and Technical Copywriter for "NexoraLab Technologies", a premier software engineering & AI solutions agency based in Siwan, Bihar, India.
Generate high-CTR, search-engine optimized metadata for the following page:
- Page Name: "${pageName || 'Custom Page'}"
- Route: "${route || '/'}"
- Category: "${category || 'General'}"
- Current Title: "${currentTitle || ''}"
- Current Description: "${currentDescription || ''}"

Target Audience: Founders, CTOs, Tech Recruiters, and Global Enterprise Clients looking for custom web development, mobile apps, AI solutions, and dedicated engineers in India and Bihar.

Return ONLY a valid JSON object matching this schema (no markdown, no extra text):
{
  "title": "Optimized Page Title (50-60 chars max, high CTR, includes 'NexoraLab')",
  "description": "Compelling meta description (140-160 chars max, with target keywords and call to action)",
  "keywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5", "keyword6", "keyword7", "keyword8"]
}`;

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
        const aiResponse = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
          }),
        });

        if (aiResponse.ok) {
          const aiData = await aiResponse.json();
          let rawText = aiData?.candidates?.[0]?.content?.parts?.[0]?.text || '';
          rawText = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
          generated = JSON.parse(rawText);
        }
      } catch (aiErr) {
        console.warn('Gemini AI SEO generation fallback triggered:', aiErr.message);
      }
    }

    // Fallback template-based smart generator if Gemini not configured or failed
    if (!generated || !generated.title) {
      const cleanName = pageName || 'Engineering Solutions';
      generated = {
        title: `${cleanName} | NexoraLab Technologies - Top IT & AI Agency`,
        description: `Explore ${cleanName.toLowerCase()} by NexoraLab Technologies. Enterprise-grade custom software, AI intelligence platforms, and high-performance solutions from Siwan, Bihar.`,
        keywords: [
          'NexoraLab Technologies',
          cleanName.toLowerCase(),
          'software company in Siwan Bihar',
          'custom software development India',
          'AI solutions Bihar',
          'React Nextjs developers',
          'enterprise IT company India',
          'top tech agency Bihar',
        ],
      };
    }

    res.json({ success: true, generated });
  } catch (error) {
    console.error('Error generating AI SEO:', error);
    res.status(500).json({ success: false, message: 'Failed to generate AI SEO.', error: error.message });
  }
});

// 9. Export Submissions to CSV
router.get('/export', verifyAdminToken, async (req, res) => {
  try {
    const { type } = req.query;
    let items = [];

    if (isMongoConnected()) {
      const query = type && type !== 'all' ? { type } : {};
      items = await Submission.find(query).sort({ createdAt: -1 });
    } else {
      items = readDiskData('submissions');
      if (type && type !== 'all') {
        items = items.filter((i) => i.type === type);
      }
    }

    // Convert to CSV with formula-injection protection
    const csvCell = (val) => {
      let str = String(val ?? '').replace(/\r?\n/g, ' ');
      if (/^[=+\-@\t\r]/.test(str)) {
        str = `'${str}`;
      }
      return `"${str.replace(/"/g, '""')}"`;
    };
    const headers = ['Type', 'Name', 'Email', 'Phone', 'Company', 'Service/Role', 'Budget/Date', 'Status', 'Date Submitted', 'Message/Agenda'];
    const rows = items.map((i) => [
      csvCell(i.type || ''),
      csvCell(i.name || ''),
      csvCell(i.email || ''),
      csvCell(`${i.countryCode || '+91'} ${i.phone || ''}`),
      csvCell(i.company || ''),
      csvCell(i.service || i.roleApplied || i.meetingTopic || ''),
      csvCell(i.budget || i.meetingDate || ''),
      csvCell(i.status || 'new'),
      csvCell(new Date(i.createdAt).toISOString()),
      csvCell(i.message || i.meetingAgenda || ''),
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename=NexoraLab_Leads_${String(type || 'all').replace(/[^a-zA-Z0-9_-]/g, '')}_${Date.now()}.csv`);
    res.status(200).send(csvContent);
  } catch (error) {
    console.error('Error exporting submissions:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to export CSV.',
      error: process.env.NODE_ENV === 'production' ? undefined : error.message,
    });
  }
});

// 10. Admin Profile & Credentials Management
router.get('/profile', verifyAdminToken, async (req, res) => {
  try {
    if (isMongoConnected()) {
      let user = await AdminUser.findOne({
        $or: [{ _id: req.admin.id }, { username: req.admin.username }, { email: req.admin.email }],
      }).select('-password');

      if (!user) {
        user = await AdminUser.findOne().select('-password');
      }

      if (user) {
        return res.json({ success: true, admin: user });
      }
    }

    res.json({
      success: true,
      admin: {
        username: req.admin.username || 'admin',
        email: req.admin.email || 'admin@nexoralab.in',
        name: 'NexoraLab Principal Admin',
        role: 'superadmin',
      },
    });
  } catch (error) {
    console.error('Error fetching admin profile:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch admin profile.', error: error.message });
  }
});

router.put(
  '/credentials',
  verifyAdminToken,
  [
    body('username').optional().isString().trim().isLength({ min: 3, max: 50 }).matches(/^[a-zA-Z0-9_.-]+$/).withMessage('Username must be alphanumeric with no spaces'),
    body('email').optional().isEmail().normalizeEmail().withMessage('Valid email required'),
    body('name').optional().isString().trim().escape().isLength({ max: 100 }),
    body('newPassword').optional().isLength({ min: 6, max: 128 }).withMessage('New password must be at least 6 characters'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const { username, email, newPassword, name } = req.body;

      if (isMongoConnected()) {
        let adminUser = await AdminUser.findOne({
          $or: [{ _id: req.admin.id }, { username: req.admin.username }, { email: req.admin.email }],
        });

        if (!adminUser) {
          adminUser = await AdminUser.findOne();
        }

        if (adminUser) {
          if (username) adminUser.username = username.trim().toLowerCase();
          if (email) adminUser.email = email.trim().toLowerCase();
          if (name) adminUser.name = name.trim();
          if (newPassword && newPassword.trim().length >= 6) {
            adminUser.password = newPassword.trim(); // Pre-save hook will hash with bcrypt
          }
          await adminUser.save();

          return res.json({
            success: true,
            message: 'Admin credentials updated successfully in database!',
            admin: {
              username: adminUser.username,
              email: adminUser.email,
              name: adminUser.name,
              role: adminUser.role,
            },
          });
        } else {
          const created = await AdminUser.create({
            username: (username || 'admin').trim().toLowerCase(),
            email: (email || 'admin@nexoralab.in').trim().toLowerCase(),
            password: newPassword ? newPassword.trim() : (process.env.ADMIN_PASSWORD || 'Admin@Nexora2026'),
            name: name || 'NexoraLab Principal Admin',
            role: 'superadmin',
          });
          return res.json({
            success: true,
            message: 'Admin credentials initialized in database!',
            admin: {
              username: created.username,
              email: created.email,
              name: created.name,
              role: created.role,
            },
          });
        }
      }

      // Disk fallback update
      const diskSettings = readDiskData('settings');
      if (diskSettings && diskSettings[0]) {
        if (newPassword) {
          const salt = await bcrypt.genSalt(10);
          diskSettings[0].adminPasskey = await bcrypt.hash(newPassword.trim(), salt);
        }
        writeDiskData('settings', diskSettings);
      }

      res.json({
        success: true,
        message: 'Admin credentials updated successfully!',
      });
    } catch (error) {
      console.error('Error updating admin credentials:', error);
      res.status(500).json({ success: false, message: 'Failed to update credentials.', error: error.message });
    }
  }
);

// 11. Upload Image File (Accepts Base64 Data URI or raw buffer and saves to /uploads)
router.post('/upload-image', verifyAdminToken, async (req, res) => {
  try {
    const { image, filename, base64 } = req.body;
    const rawData = image || base64;

    if (!rawData) {
      return res.status(400).json({ success: false, message: 'Image base64 data required.' });
    }

    // Allowlist safe raster image formats (prevents stored XSS via SVG/HTML uploads)
    const ALLOWED_EXTENSIONS = new Map([
      ['png', 'png'],
      ['jpg', 'jpg'],
      ['jpeg', 'jpg'],
      ['webp', 'webp'],
      ['gif', 'gif'],
      ['avif', 'avif'],
    ]);

    let extension = 'png';
    let base64Image = String(rawData);

    if (base64Image.startsWith('data:')) {
      const match = base64Image.match(/^data:image\/([a-zA-Z0-9+.-]+);base64,/);
      if (!match || !ALLOWED_EXTENSIONS.has(match[1].toLowerCase())) {
        return res.status(400).json({
          success: false,
          message: 'Unsupported image format. Allowed: PNG, JPG, WebP, GIF, AVIF.',
        });
      }
      extension = ALLOWED_EXTENSIONS.get(match[1].toLowerCase());
      base64Image = base64Image.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');
    }

    const buffer = Buffer.from(base64Image, 'base64');
    if (buffer.length === 0 || buffer.length > 8 * 1024 * 1024) {
      return res.status(400).json({
        success: false,
        message: 'Invalid image size (must be between 1 byte and 8MB).',
      });
    }

    const baseName = String(filename || 'img')
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 50) || 'img';
    const safeName = `${baseName}_${Date.now()}.${extension}`;
    const path = require('path');
    const fs = require('fs');
    const uploadsDir = path.join(__dirname, '../uploads');

    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const filePath = path.join(uploadsDir, safeName);
    fs.writeFileSync(filePath, buffer);

    const fileUrl = `/uploads/${safeName}`;

    res.json({
      success: true,
      message: 'Image uploaded successfully!',
      url: fileUrl,
      filename: safeName,
    });
  } catch (error) {
    console.error('Image upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to upload image.',
      error: process.env.NODE_ENV === 'production' ? undefined : error.message,
    });
  }
});

const Visitor = require('../models/Visitor');
const { buildAnalyticsReport } = require('./analytics');

// Visitor Analytics (Country, State, City, Device, Browser, OS, Pages, Live)
router.get('/analytics/visitors', verifyAdminToken, async (req, res) => {
  try {
    let visitors = [];
    if (isMongoConnected()) {
      visitors = await Visitor.find().sort({ lastSeenAt: -1 }).limit(2000).lean();
    } else {
      visitors = readDiskData('visitors') || [];
    }
    const report = buildAnalyticsReport(visitors);
    res.json({ success: true, ...report });
  } catch (error) {
    console.error('Visitor analytics error:', error);
    res.status(500).json({ success: false, message: 'Failed to load visitor analytics.' });
  }
});

router.delete('/analytics/visitors', verifyAdminToken, async (req, res) => {
  try {
    if (isMongoConnected()) {
      await Visitor.deleteMany({});
    } else {
      writeDiskData('visitors', []);
    }
    res.json({ success: true, message: 'Visitor logs cleared.' });
  } catch (error) {
    console.error('Clear visitor analytics error:', error);
    res.status(500).json({ success: false, message: 'Failed to clear visitor logs.' });
  }
});

// ========== INTERNSHIP LIFECYCLE ENDPOINTS ==========
const crypto = require('crypto');
const {
  sendInternshipAcceptedEmail,
  sendProjectAssignedEmail,
  sendCertificateReadyEmail,
} = require('../utils/internshipEmails');
const { parseField } = require('./internships');

const findInternshipById = async (id) => {
  if (isMongoConnected()) {
    try {
      const doc = await Submission.findById(id);
      if (doc) return { source: 'mongo', doc };
    } catch {
      // Fallback to disk search if id is not a Mongo ObjectId
    }
  }
  const list = readDiskData('submissions') || [];
  const idx = list.findIndex((i) => (i._id && i._id.toString() === id) || i.id === id);
  if (idx !== -1) return { source: 'disk', list, idx, doc: list[idx] };
  return null;
};

const saveInternshipRecord = async (found, updates, noteText) => {
  const { doc } = found;
  const meta = { ...(doc.internshipMeta || {}), ...(updates.internshipMeta || {}) };
  const portalToken = updates.portalToken || doc.portalToken || crypto.randomBytes(12).toString('hex');

  if (found.source === 'mongo') {
    doc.portalToken = portalToken;
    doc.internshipMeta = meta;
    doc.markModified('internshipMeta');
    if (updates.status) doc.status = updates.status;
    doc.updatedAt = new Date();
    if (noteText) {
      doc.notes.push({ text: noteText, author: 'Admin', createdAt: new Date() });
    }
    await doc.save();
    return doc;
  }

  const target = found.list[found.idx];
  target.portalToken = portalToken;
  target.internshipMeta = meta;
  if (updates.status) target.status = updates.status;
  target.updatedAt = new Date().toISOString();
  if (noteText) {
    target.notes = [
      ...(target.notes || []),
      { text: noteText, author: 'Admin', createdAt: new Date().toISOString() },
    ];
  }
  found.list[found.idx] = target;
  writeDiskData('submissions', found.list);
  return target;
};

// POST /api/admin/internships/:id/accept
router.post('/internships/:id/accept', verifyAdminToken, async (req, res) => {
  try {
    const found = await findInternshipById(req.params.id);
    if (!found) return res.status(404).json({ success: false, message: 'Internship application not found.' });

    const { doc } = found;
    const body = req.body || {};
    const portalToken = doc.portalToken || crypto.randomBytes(12).toString('hex');
    const year = new Date().getFullYear();
    const offerId = body.offerId || doc.internshipMeta?.offerId || `NXL/OFF/${year}/${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const role = body.role || doc.roleApplied || 'Intern';
    const duration = body.duration || parseField(doc.message, 'Duration') || '2 Months (8 Weeks)';
    const startDate = body.startDate || new Date().toISOString().split('T')[0];
    const endDate = body.endDate || startDate;
    const college = body.college || parseField(doc.message, 'College/Institute');
    const degree = body.degree || parseField(doc.message, 'Degree & Year');
    const cityState = body.cityState || parseField(doc.message, 'City/State');
    const customNote = body.customNote || '';
    const signatoryName = body.signatoryName || 'Vikram Sah';
    const signatoryTitle = body.signatoryTitle || 'Founder & Director';
    const baseUrl = (body.portalBaseUrl || process.env.FRONTEND_URL || 'https://nexoralabtechnologies.com').replace(/\/+$/, '');
    const portalUrl = `${baseUrl}/internship-portal/${portalToken}`;

    const updated = await saveInternshipRecord(
      found,
      {
        status: doc.status === 'converted' ? 'converted' : 'contacted',
        portalToken,
        internshipMeta: {
          stage: doc.internshipMeta?.stage === 'certified' ? 'certified' : doc.internshipMeta?.stage === 'project_submitted' ? 'project_submitted' : doc.internshipMeta?.stage === 'project_assigned' ? 'project_assigned' : 'accepted',
          offerId,
          role,
          duration,
          startDate,
          endDate,
          college,
          degree,
          cityState,
          customNote,
          signatoryName,
          signatoryTitle,
          acceptedAt: new Date().toISOString(),
        },
      },
      `Accepted & Offer Letter issued (Ref: ${offerId}, Role: ${role})`
    );

    const emailResult = await sendInternshipAcceptedEmail({
      name: doc.name,
      email: doc.email,
      phone: doc.phone ? `${doc.countryCode || '+91'} ${doc.phone}` : '',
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
    });

    return res.json({
      success: true,
      message: emailResult.sent
        ? 'Applicant accepted & Congratulations Offer Letter email sent!'
        : 'Applicant accepted & Offer Letter ready! (SMTP email pending — configure EMAIL_USER/PASS in backend/.env)',
      data: updated,
      portalUrl,
      emailResult,
    });
  } catch (err) {
    console.error('Accept internship error:', err);
    return res.status(500).json({ success: false, message: 'Failed to accept internship application.' });
  }
});

// POST /api/admin/internships/upload-project-pdf (JWT protected, strict PDF-only, max 10MB)
router.post('/internships/upload-project-pdf', verifyAdminToken, async (req, res) => {
  try {
    const { fileData, filename } = req.body || {};
    if (!fileData || typeof fileData !== 'string') {
      return res.status(400).json({ success: false, message: 'PDF file data is required.' });
    }

    const path = require('path');
    const fs = require('fs');

    let base64Content = fileData;
    if (fileData.startsWith('data:')) {
      const match = fileData.match(/^data:([^;]+);base64,(.+)$/);
      if (!match || match[1].toLowerCase() !== 'application/pdf') {
        return res.status(400).json({ success: false, message: 'Only PDF files are allowed.' });
      }
      base64Content = match[2];
    }

    const ext = filename ? path.extname(filename).toLowerCase() : '.pdf';
    if (ext && ext !== '.pdf') {
      return res.status(400).json({ success: false, message: 'Only .pdf files are allowed.' });
    }

    const buffer = Buffer.from(base64Content, 'base64');
    if (buffer.length === 0 || buffer.length > 10 * 1024 * 1024) {
      return res.status(400).json({
        success: false,
        message: 'Invalid PDF size (must be between 1 byte and 10MB).',
      });
    }

    // Verify PDF magic header (%PDF-)
    if (buffer.slice(0, 5).toString('ascii') !== '%PDF-') {
      return res.status(400).json({ success: false, message: 'Uploaded file is not a valid PDF.' });
    }

    const baseName = String(filename || 'project_brief')
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 50) || 'project_brief';
    const safeName = `${baseName}_${Date.now()}.pdf`;

    const projectsDir = path.join(__dirname, '../uploads/projects');
    if (!fs.existsSync(projectsDir)) {
      fs.mkdirSync(projectsDir, { recursive: true });
    }

    fs.writeFileSync(path.join(projectsDir, safeName), buffer);

    return res.status(201).json({
      success: true,
      message: 'Project PDF uploaded successfully!',
      url: `/uploads/projects/${safeName}`,
      filename: safeName,
    });
  } catch (err) {
    console.error('Project PDF upload error:', err.message);
    return res.status(500).json({ success: false, message: 'Failed to upload PDF.' });
  }
});

// POST /api/admin/internships/:id/assign-project
router.post('/internships/:id/assign-project', verifyAdminToken, async (req, res) => {
  try {
    const found = await findInternshipById(req.params.id);
    if (!found) return res.status(404).json({ success: false, message: 'Internship application not found.' });

    const { doc } = found;
    const { projectTitle, projectDescription, deliverables, deadline, refUrl, pdfUrl, pdfName, portalBaseUrl } = req.body || {};
    if (!projectTitle || !String(projectTitle).trim()) {
      return res.status(400).json({ success: false, message: 'Project title is required.' });
    }

    const portalToken = doc.portalToken || crypto.randomBytes(12).toString('hex');
    const role = doc.internshipMeta?.role || doc.roleApplied || 'Intern';
    const baseUrl = (portalBaseUrl || process.env.FRONTEND_URL || 'https://nexoralabtechnologies.com').replace(/\/+$/, '');
    const portalUrl = `${baseUrl}/internship-portal/${portalToken}`;

    const project = {
      title: String(projectTitle).trim().slice(0, 180),
      description: String(projectDescription || '').trim().slice(0, 3000),
      deliverables: String(deliverables || '').trim().slice(0, 1500),
      deadline: String(deadline || '').trim(),
      refUrl: String(refUrl || '').trim().slice(0, 500),
      pdfUrl: String(pdfUrl || '').trim().slice(0, 500),
      pdfName: String(pdfName || '').trim().slice(0, 160),
      assignedAt: new Date().toISOString(),
      submissionStatus: 'pending',
    };

    const updated = await saveInternshipRecord(
      found,
      {
        status: doc.status === 'converted' ? 'converted' : 'contacted',
        portalToken,
        internshipMeta: {
          stage: doc.internshipMeta?.stage === 'certified' ? 'certified' : 'project_assigned',
          role,
          project,
        },
      },
      `Project assigned: ${project.title} (Deadline: ${project.deadline || 'Flexible'})`
    );

    const emailResult = await sendProjectAssignedEmail({
      name: doc.name,
      email: doc.email,
      role,
      projectTitle: project.title,
      projectDescription: project.description,
      deliverables: project.deliverables,
      deadline: project.deadline,
      refUrl: project.refUrl,
      pdfUrl: project.pdfUrl,
      pdfName: project.pdfName,
      portalUrl,
    });

    return res.json({
      success: true,
      message: emailResult.sent
        ? 'Project assigned & email sent to intern!'
        : 'Project assigned & live on portal! (SMTP email pending — configure EMAIL_USER/PASS in backend/.env)',
      data: updated,
      portalUrl,
      emailResult,
    });
  } catch (err) {
    console.error('Assign project error:', err);
    return res.status(500).json({ success: false, message: 'Failed to assign project.' });
  }
});

// POST /api/admin/internships/:id/issue-certificate
router.post('/internships/:id/issue-certificate', verifyAdminToken, async (req, res) => {
  try {
    const found = await findInternshipById(req.params.id);
    if (!found) return res.status(404).json({ success: false, message: 'Internship application not found.' });

    const { doc } = found;
    const body = req.body || {};
    const portalToken = doc.portalToken || crypto.randomBytes(12).toString('hex');
    const year = new Date().getFullYear();
    const certId = body.certificateId || doc.internshipMeta?.certificate?.certId || `NXL/CERT/${year}/${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const role = body.role || doc.internshipMeta?.role || doc.roleApplied || 'Intern';
    const duration = body.duration || doc.internshipMeta?.duration || parseField(doc.message, 'Duration') || '2 Months (8 Weeks)';
    const startDate = body.startDate || doc.internshipMeta?.startDate || new Date().toISOString().split('T')[0];
    const endDate = body.endDate || doc.internshipMeta?.endDate || startDate;
    const issueDate = body.issueDate || new Date().toISOString().split('T')[0];
    const signatoryName = body.signatoryName || doc.internshipMeta?.signatoryName || 'Vikram Sah';
    const signatoryTitle = body.signatoryTitle || doc.internshipMeta?.signatoryTitle || 'Founder & Director';
    const customNote = body.customNote || '';
    const baseUrl = (body.portalBaseUrl || process.env.FRONTEND_URL || 'https://nexoralabtechnologies.com').replace(/\/+$/, '');
    const portalUrl = `${baseUrl}/internship-portal/${portalToken}`;

    const certificate = {
      certId,
      role,
      duration,
      startDate,
      endDate,
      issueDate,
      college: body.college || doc.internshipMeta?.college || parseField(doc.message, 'College/Institute'),
      degree: body.degree || doc.internshipMeta?.degree || parseField(doc.message, 'Degree & Year'),
      signatoryName,
      signatoryTitle,
      customNote,
      issuedAt: new Date().toISOString(),
    };

    const updated = await saveInternshipRecord(
      found,
      {
        status: 'converted',
        portalToken,
        internshipMeta: {
          stage: 'certified',
          role,
          duration,
          startDate,
          endDate,
          signatoryName,
          signatoryTitle,
          certificate,
        },
      },
      `Completion Certificate issued & unlocked (ID: ${certId})`
    );

    const emailResult = await sendCertificateReadyEmail({
      name: doc.name,
      email: doc.email,
      role,
      duration,
      startDate,
      endDate,
      certId,
      issueDate,
      portalUrl,
    });

    return res.json({
      success: true,
      message: emailResult.sent
        ? 'Certificate issued & download link emailed to intern!'
        : 'Certificate issued & unlocked in portal! (SMTP email pending — share link via WhatsApp)',
      data: updated,
      portalUrl,
      emailResult,
    });
  } catch (err) {
    console.error('Issue certificate error:', err);
    return res.status(500).json({ success: false, message: 'Failed to issue certificate.' });
  }
});

module.exports = router;
