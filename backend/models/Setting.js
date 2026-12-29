const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      default: 'NexoraLab Technologies',
    },
    tagline: {
      type: String,
      default: 'Innovate • Build • Elevate',
    },
    contactEmail: {
      type: String,
      default: 'nexoralabtechnologies@gmail.com',
    },
    contactPhone: {
      type: String,
      default: '+91 70798 84369',
    },
    whatsappNumber: {
      type: String,
      default: '+917079884369',
    },
    hqAddress: {
      type: String,
      default: 'Siwan, Bihar 841226, India',
    },
    socialLinks: {
      linkedin: {
        type: String,
        default: 'https://www.linkedin.com/company/135297535/',
      },
      instagram: {
        type: String,
        default: 'https://www.instagram.com/nexoralabtechnology/',
      },
      facebook: {
        type: String,
        default: 'https://www.facebook.com/profile.php?id=61592465423073',
      },
      youtube: {
        type: String,
        default: 'https://www.youtube.com/@NexoraLabTechnologies',
      },
      twitter: {
        type: String,
        default: 'https://x.com/nexoralab',
      },
      github: {
        type: String,
        default: 'https://github.com/NexoraLab',
      },
    },
    stats: {
      uptimeSLA: {
        type: String,
        default: '99.9%',
      },
      productionSystems: {
        type: String,
        default: '40+',
      },
      aiResumesProcessed: {
        type: String,
        default: '50K+',
      },
      supportAvailability: {
        type: String,
        default: '24/7',
      },
    },
    adminPasskeyHash: {
      type: String,
      default: '', // If empty, defaults to fallback master passkey in code
    },
    notificationEmail: {
      type: String,
      default: 'nexoralabtechnologies@gmail.com',
    },
    emailNotificationsEnabled: {
      type: Boolean,
      default: true,
    },
    seo: {
      global: {
        siteTitle: {
          type: String,
          default: 'NexoraLab Technologies | AI-Powered Smart Hiring & Custom Software Solutions',
        },
        siteDescription: {
          type: String,
          default: 'NexoraLab Technologies is a premier software engineering & AI company in Siwan, Bihar, India. We build custom enterprise web apps, mobile solutions, cloud DevOps systems, and smart AI talent intelligence suites.',
        },
        defaultKeywords: {
          type: [String],
          default: [
            'NexoraLab Technologies',
            'software company in Siwan Bihar',
            'best IT company in Bihar',
            'custom software development company India',
            'full stack web development',
            'React Next.js development agency',
            'mobile app development Flutter React Native',
            'AI software solutions',
            'ATS resume score checker AI',
            'cloud DevOps AWS architecture',
            'hire dedicated software engineers',
            'enterprise ERP CRM software solutions',
            'smart AI hiring platform',
            'software developers in Siwan',
          ],
        },
        author: {
          type: String,
          default: 'NexoraLab Technologies',
        },
        publisher: {
          type: String,
          default: 'NexoraLab Technologies',
        },
        canonicalBase: {
          type: String,
          default: 'https://nexoralabtechnologies.com',
        },
        ogImage: {
          type: String,
          default: 'https://nexoralabtechnologies.com/Circlelogo.png',
        },
        twitterHandle: {
          type: String,
          default: '@nexoralab',
        },
        twitterCardType: {
          type: String,
          default: 'summary_large_image',
        },
        robotsDirective: {
          type: String,
          default: 'index, follow',
        },
        googleSiteVerification: {
          type: String,
          default: '',
        },
        bingVerification: {
          type: String,
          default: '',
        },
        googleAnalyticsId: {
          type: String,
          default: '',
        },
        googleTagManagerId: {
          type: String,
          default: '',
        },
        geoRegion: {
          type: String,
          default: 'IN-BR',
        },
        geoPlacename: {
          type: String,
          default: 'Siwan, Bihar, India',
        },
        geoPosition: {
          type: String,
          default: '26.2196;84.3567',
        },
        customHeadTags: {
          type: String,
          default: '',
        },
      },
      pages: [
        {
          route: { type: String, required: true },
          pageName: { type: String, required: true },
          category: { type: String, default: 'General' },
          title: { type: String, required: true },
          description: { type: String, required: true },
          keywords: { type: [String], default: [] },
          canonical: { type: String, default: '' },
          ogImage: { type: String, default: '' },
          ogType: { type: String, default: 'website' },
          robots: { type: String, default: 'index, follow' },
          schemaJson: { type: String, default: '' },
          isActive: { type: Boolean, default: true },
        },
      ],
      sitemap: {
        enabled: { type: Boolean, default: true },
        changefreq: { type: String, default: 'weekly' },
        priority: { type: Number, default: 0.8 },
        customRoutes: { type: [String], default: [] },
      },
      robotsTxt: {
        content: {
          type: String,
          default: 'User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/admin/\n\nSitemap: https://nexoralabtechnologies.com/sitemap.xml',
        },
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.models.Setting || mongoose.model('Setting', settingSchema);
