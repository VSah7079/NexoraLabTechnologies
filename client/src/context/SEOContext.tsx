import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { contentService, PublicSEOConfig, PublicPageSEO } from '@/services/content.service';

interface SEOContextType {
  seoConfig: PublicSEOConfig | null;
  loading: boolean;
  refreshSeo: () => Promise<void>;
  getRouteSEO: (pathname: string) => PublicPageSEO | undefined;
}

const SEOContext = createContext<SEOContextType | undefined>(undefined);

export const SEOProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [seoConfig, setSeoConfig] = useState<PublicSEOConfig | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchSeo = useCallback(async () => {
    try {
      const data = await contentService.getSeoSettings();
      if (data) {
        setSeoConfig(data);
      }
    } catch (err) {
      console.warn('Could not load dynamic SEO config:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSeo();
  }, [fetchSeo]);

  const getRouteSEO = useCallback(
    (pathname: string): PublicPageSEO | undefined => {
      if (!seoConfig || !seoConfig.pages || seoConfig.pages.length === 0) return undefined;

      // Normalize pathname
      let clean = pathname.trim();
      if (clean !== '/' && clean.endsWith('/')) {
        clean = clean.slice(0, -1);
      }
      if (!clean) clean = '/';

      // Match exact route
      const exactMatch = seoConfig.pages.find(
        (p) => p.route === clean || (clean === '' && p.route === '/') || (clean === '/home' && p.route === '/')
      );

      if (exactMatch) return exactMatch;

      // Check subroutes prefix (e.g., if page route is /services and url is /services/...)
      const prefixMatch = seoConfig.pages.find(
        (p) => p.route !== '/' && clean.startsWith(p.route)
      );

      return prefixMatch;
    },
    [seoConfig]
  );

  return (
    <SEOContext.Provider
      value={{
        seoConfig,
        loading,
        refreshSeo: fetchSeo,
        getRouteSEO,
      }}
    >
      {children}
    </SEOContext.Provider>
  );
};

export const useSEOConfig = (): SEOContextType => {
  const context = useContext(SEOContext);
  if (!context) {
    // Return a resilient fallback if outside provider
    return {
      seoConfig: null,
      loading: false,
      refreshSeo: async () => {},
      getRouteSEO: () => undefined,
    };
  }
  return context;
};
