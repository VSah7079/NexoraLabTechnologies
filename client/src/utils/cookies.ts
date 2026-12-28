// Zero-dependency first-party cookie & consent utilities for NexoraLab

export interface CookieConsent {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

export const CONSENT_COOKIE = "nx_cookie_consent";
export const VISITOR_COOKIE = "nx_vid";
export const CONSENT_EVENT = "nx-consent-updated";
export const OPEN_COOKIE_MODAL_EVENT = "nx-open-cookie-settings";

export const getCookie = (name: string): string | null => {
  if (typeof document === "undefined") return null;
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = document.cookie.match(new RegExp(`(?:^|; )${escaped}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
};

export const setCookie = (name: string, value: string, days = 180) => {
  if (typeof document === "undefined") return;
  const maxAge = Math.max(0, Math.floor(days * 86400));
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
};

export const deleteCookie = (name: string) => {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
};

export const getCookieConsent = (): CookieConsent | null => {
  const raw = getCookie(CONSENT_COOKIE);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed === "object" && parsed !== null) {
      return {
        necessary: true,
        analytics: Boolean(parsed.analytics),
        marketing: Boolean(parsed.marketing),
        updatedAt: String(parsed.updatedAt || new Date().toISOString()),
      };
    }
  } catch {
    return null;
  }
  return null;
};

export const saveCookieConsent = (prefs: {
  analytics: boolean;
  marketing: boolean;
}): CookieConsent => {
  const consent: CookieConsent = {
    necessary: true,
    analytics: Boolean(prefs.analytics),
    marketing: Boolean(prefs.marketing),
    updatedAt: new Date().toISOString(),
  };

  setCookie(CONSENT_COOKIE, JSON.stringify(consent), 180);

  if (!consent.analytics) {
    deleteCookie(VISITOR_COOKIE);
  }
  if (!consent.marketing) {
    deleteCookie("nx_utm_source");
    deleteCookie("nx_utm_medium");
    deleteCookie("nx_utm_campaign");
  } else {
    captureUtmCookies();
  }

  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: consent }));
  return consent;
};

export const captureUtmCookies = () => {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const source = params.get("utm_source");
  const medium = params.get("utm_medium");
  const campaign = params.get("utm_campaign");

  if (source) setCookie("nx_utm_source", source.slice(0, 60), 30);
  if (medium) setCookie("nx_utm_medium", medium.slice(0, 60), 30);
  if (campaign) setCookie("nx_utm_campaign", campaign.slice(0, 80), 30);
};

export const openCookieSettings = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_COOKIE_MODAL_EVENT));
  }
};
