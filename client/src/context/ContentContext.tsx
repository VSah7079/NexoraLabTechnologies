import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { contentService, type PublicSettings } from "@/services/content.service";

export interface CMSContentItem {
  _id?: string;
  id?: string;
  type?: string;
  title?: string;
  subtitle?: string;
  badge?: string;
  category?: string;
  description?: string;
  content?: string;
  imageUrl?: string;
  image?: string;
  features?: string[];
  techStack?: string[];
  tags?: string[];
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  liveUrl?: string;
  timeline?: string;
  client?: string;
  metric?: string;
  metricLabel?: string;
  readTime?: string;
  date?: string;
  order?: number;
  isActive?: boolean;
  createdAt?: string;
}

interface ContentContextType {
  settings: PublicSettings | null;
  sections: CMSContentItem[];
  services: CMSContentItem[];
  portfolio: CMSContentItem[];
  insights: CMSContentItem[];
  loaded: boolean;
  getSection: (category: string) => CMSContentItem | undefined;
  refreshContent: () => Promise<void>;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [settings, setSettings] = useState<PublicSettings | null>(null);
  const [sections, setSections] = useState<CMSContentItem[]>([]);
  const [services, setServices] = useState<CMSContentItem[]>([]);
  const [portfolio, setPortfolio] = useState<CMSContentItem[]>([]);
  const [insights, setInsights] = useState<CMSContentItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  const fetchAll = useCallback(async () => {
    try {
      const [sRes, secRes, svcRes, portRes, insRes] = await Promise.allSettled([
        contentService.getSettings(),
        contentService.getContent("sections"),
        contentService.getContent("services"),
        contentService.getContent("portfolio"),
        contentService.getContent("insights"),
      ]);

      if (sRes.status === "fulfilled" && sRes.value) setSettings(sRes.value);
      if (secRes.status === "fulfilled" && Array.isArray(secRes.value))
        setSections(secRes.value);
      if (svcRes.status === "fulfilled" && Array.isArray(svcRes.value))
        setServices(svcRes.value);
      if (portRes.status === "fulfilled" && Array.isArray(portRes.value))
        setPortfolio(portRes.value);
      if (insRes.status === "fulfilled" && Array.isArray(insRes.value))
        setInsights(insRes.value);
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const getSection = useCallback(
    (category: string): CMSContentItem | undefined => {
      const target = category.trim().toLowerCase();
      return sections.find(
        (s) =>
          s.isActive !== false &&
          String(s.category || "")
            .trim()
            .toLowerCase() === target
      );
    },
    [sections]
  );

  const value = useMemo<ContentContextType>(
    () => ({
      settings,
      sections,
      services,
      portfolio,
      insights,
      loaded,
      getSection,
      refreshContent: fetchAll,
    }),
    [settings, sections, services, portfolio, insights, loaded, getSection, fetchAll]
  );

  return (
    <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
  );
};

export const useSiteContent = (): ContentContextType => {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    return {
      settings: null,
      sections: [],
      services: [],
      portfolio: [],
      insights: [],
      loaded: false,
      getSection: () => undefined,
      refreshContent: async () => {},
    };
  }
  return ctx;
};
