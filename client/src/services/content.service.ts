const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

export interface PublicSettings {
  companyName: string;
  tagline: string;
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string;
  hqAddress: string;
  socialLinks: {
    linkedin?: string;
    instagram?: string;
    facebook?: string;
    youtube?: string;
    twitter?: string;
    github?: string;
  };
  stats: {
    uptimeSLA?: string;
    productionSystems?: string;
    aiResumesProcessed?: string;
    supportAvailability?: string;
  };
}

export interface PublicPageSEO {
  route: string;
  pageName: string;
  category?: string;
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'profile';
  robots?: 'index, follow' | 'noindex, nofollow' | 'noindex, follow';
  schemaJson?: string;
  isActive?: boolean;
}

export interface PublicSEOConfig {
  global: {
    siteTitle: string;
    siteDescription: string;
    defaultKeywords: string[];
    author?: string;
    publisher?: string;
    canonicalBase?: string;
    ogImage?: string;
    twitterHandle?: string;
    twitterCardType?: string;
    robotsDirective?: string;
    googleSiteVerification?: string;
    bingVerification?: string;
    googleAnalyticsId?: string;
    googleTagManagerId?: string;
    geoRegion?: string;
    geoPlacename?: string;
    geoPosition?: string;
    customHeadTags?: string;
  };
  pages: PublicPageSEO[];
}

export const contentService = {
  getContent: async (type: 'services' | 'products' | 'portfolio' | 'insights' | 'testimonials' | 'faqs' | 'sections' | string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/content/${type}`);
      const data = await res.json();
      if (data.success && Array.isArray(data.items)) {
        return data.items;
      }
      return [];
    } catch (err) {
      console.warn(`Content API fallback for ${type}:`, err);
      return [];
    }
  },

  getSettings: async (): Promise<PublicSettings | null> => {
    try {
      const res = await fetch(`${API_BASE_URL}/content/meta/settings`);
      const data = await res.json();
      if (data.success && data.settings) {
        return data.settings;
      }
      return null;
    } catch (err) {
      console.warn('Settings API fallback:', err);
      return null;
    }
  },

  getSeoSettings: async (): Promise<PublicSEOConfig | null> => {
    try {
      const res = await fetch(`${API_BASE_URL}/content/meta/seo`);
      const data = await res.json();
      if (data.success && data.seo) {
        return data.seo;
      }
      return null;
    } catch (err) {
      console.warn('SEO API fallback:', err);
      return null;
    }
  },
};
