const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const hpp = require('hpp');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Import security middlewares
const {
  globalLimiter,
  authLimiter,
  formsLimiter,
  aiLimiter,
} = require('./middleware/security');

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const aiRoutes = require('./routes/ai');
const formsRoutes = require('./routes/forms');
const adminRoutes = require('./routes/admin');
const contentRoutes = require('./routes/content');
const { router: analyticsRoutes } = require('./routes/analytics');
const { router: internshipsRoutes } = require('./routes/internships');

const isProd = process.env.NODE_ENV === 'production';

// Refuse weak/missing JWT_SECRET warning in production
if (isProd && (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 24)) {
  console.error('[SECURITY ERROR] Set a strong JWT_SECRET (>= 24 chars) in production environment variables.');
}

// Initialize express app
const app = express();
app.disable('x-powered-by');

// 1. Trust proxy (Required for accurate IP rate limiting behind reverse proxies/Cloudflare/Nginx)
app.set('trust proxy', 1);

// 2. Helmet HTTP Security Headers (XSS, Clickjacking, MIME sniffing, HSTS protection)
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: false, // Managed by client/edge proxy
  })
);

// 3. Secure CORS Configuration
const envOrigins = [
  process.env.FRONTEND_URL,
  ...(process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : []),
]
  .map((o) => (o || '').trim().replace(/\/+$/, ''))
  .filter(Boolean);

const allowedOrigins = Array.from(
  new Set([
    'http://localhost:5173',
    'http://localhost:3000',
    'http://localhost:5174',
    'https://nexoralabtechnologies.com',
    'https://www.nexoralabtechnologies.com',
    'https://nexora-lab-technologies.vercel.app',
    ...envOrigins,
  ])
);

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps, curl, Postman) or matched origins
      if (!origin || allowedOrigins.includes(origin) || !isProd) {
        callback(null, true);
      } else {
        callback(new Error('Blocked by CORS policy: Unauthorized origin.'));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
  })
);

const path = require('path');
const fs = require('fs');

const UPLOADS_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// 4. Request Body Parsers with 10mb limit for image uploads
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static uploads serving (hardened: no dotfiles, 7d cache, nosniff)
app.use(
  '/uploads',
  express.static(UPLOADS_DIR, {
    dotfiles: 'ignore',
    maxAge: '7d',
    index: false,
    setHeaders: (res) => {
      res.setHeader('X-Content-Type-Options', 'nosniff');
    },
  })
);

// 5. NoSQL Injection Sanitization (Strips MongoDB operators like $gt, $ne, etc.)
app.use(mongoSanitize());

// 6. HTTP Parameter Pollution Protection
app.use(hpp());

// 7. Global API Rate Limiter
app.use('/api', globalLimiter);

const { seedInitialData } = require('./utils/seedData');

// Database connection with error tolerance
const mongoUri = process.env.MONGODB_URI && process.env.MONGODB_URI.trim();
if (mongoUri) {
  mongoose
    .connect(mongoUri, { serverSelectionTimeoutMS: 3000 })
    .then(async () => {
      console.log('MongoDB connected successfully');
      await seedInitialData();
    })
    .catch((err) => {
      console.warn('MongoDB unavailable (resilient disk fallback active):', err.message);
      seedInitialData();
    });
} else {
  console.warn('MONGODB_URI not configured in backend/.env — running with resilient disk fallback.');
  seedInitialData();
}

// 8. Mount Routes with Targeted Security Limiters
app.use('/api/forms', formsLimiter, formsRoutes);
app.use('/api/admin', authLimiter, adminRoutes);
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/ai', aiLimiter, aiRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/internships', internshipsRoutes);
app.use('/api/user', userRoutes);

// Dynamic Sitemap.xml Generator
const Setting = require('./models/Setting');
const { defaultSettings, isMongoConnected, readDiskData } = require('./utils/storage');

const getLiveSeoData = async () => {
  let settings = defaultSettings;
  if (isMongoConnected()) {
    const doc = await Setting.findOne();
    if (doc && doc.seo) settings = doc;
  } else {
    const diskSettings = readDiskData('settings');
    if (diskSettings && diskSettings[0] && diskSettings[0].seo) {
      settings = diskSettings[0];
    }
  }
  return settings.seo || defaultSettings.seo;
};

const handleSitemap = async (req, res) => {
  try {
    const seoData = await getLiveSeoData();
    const baseUrl = (seoData.global?.canonicalBase || 'https://nexoralabtechnologies.com').replace(/\/+$/, '');
    const pages = (seoData.pages || defaultSettings.seo.pages).filter((p) => p.isActive !== false && p.robots !== 'noindex, nofollow');
    const today = new Date().toISOString().split('T')[0];

    const urlsXml = pages
      .map((p) => {
        const cleanRoute = p.route === '/' ? '' : (p.route.startsWith('/') ? p.route : `/${p.route}`);
        const loc = `${baseUrl}${cleanRoute}`;
        const priority = p.route === '/' ? '1.0' : p.category === 'Core Pages' ? '0.9' : '0.8';
        const changefreq = p.route === '/' ? 'daily' : 'weekly';
        return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
      })
      .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>`;

    res.header('Content-Type', 'application/xml; charset=utf-8');
    res.send(xml);
  } catch (err) {
    console.error('Error generating sitemap:', err);
    res.status(500).send('Error generating sitemap');
  }
};

const handleRobotsTxt = async (req, res) => {
  try {
    const seoData = await getLiveSeoData();
    const robotsContent = seoData.robotsTxt?.content || 'User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/admin/\n\nSitemap: https://nexoralabtechnologies.com/sitemap.xml';

    res.header('Content-Type', 'text/plain; charset=utf-8');
    res.send(robotsContent);
  } catch (err) {
    console.error('Error generating robots.txt:', err);
    res.status(500).send('User-agent: *\nAllow: /\nDisallow: /admin/');
  }
};

app.get('/sitemap.xml', handleSitemap);
app.get('/api/sitemap.xml', handleSitemap);
app.get('/robots.txt', handleRobotsTxt);
app.get('/api/robots.txt', handleRobotsTxt);

// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'NexoraLab Technologies Secure API Server running',
    timestamp: new Date(),
    security: {
      rateLimiter: 'Active',
      helmet: 'Active',
      noSqlSanitize: 'Active',
      hpp: 'Active',
    },
    mongoConnected: mongoose.connection.readyState === 1,
  });
});

// 404 handler for unknown API routes
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found.',
  });
});

// Production-Safe Error Handling Middleware (Zero stack trace or internal path leaks)
app.use((err, req, res, next) => {
  console.error('[API ERROR]', err.message);
  const status = err.status || (err.message && err.message.startsWith('Blocked by CORS') ? 403 : 500);
  res.status(status).json({
    success: false,
    message: status >= 500 && isProd ? 'An unexpected internal server error occurred.' : (err.message || 'Request failed.'),
    error: !isProd ? err.stack : undefined,
  });
});

// Start server
const PORT = process.env.PORT || 8000;
const server = app.listen(PORT, () => {
  console.log(`NexoraLab Technologies Hardened API Server running on port ${PORT} (${process.env.NODE_ENV || 'development'})`);
});

// Graceful shutdown
const shutdown = (signal) => {
  console.log(`Received ${signal}. Closing HTTP server and MongoDB connection...`);
  server.close(async () => {
    try {
      if (mongoose.connection.readyState === 1) {
        await mongoose.connection.close();
      }
    } finally {
      process.exit(0);
    }
  });
  setTimeout(() => process.exit(1), 10000).unref();
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason);
});
