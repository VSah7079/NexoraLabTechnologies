// src/components/common/SEO.tsx
import React from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { SITE } from "@/constants/site";
import { useSEOConfig } from "@/context/SEOContext";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string | string[];
  canonical?: string;
  image?: string;
  type?: "website" | "article" | "profile";
  robots?: "index, follow" | "noindex, nofollow" | "noindex, follow";
  schema?: Record<string, unknown> | Record<string, unknown>[];
  author?: string;
}

const defaultKeywords = [
  "Bihar no 1 software agency",
  "no 1 software company in Bihar",
  "best software company in Bihar",
  "best IT company in Bihar",
  "top software agency Bihar",
  "NexoraLab Technologies",
  "software company in Siwan",
  "web development company in Bihar",
  "web development company in Patna",
  "mobile app development company in Bihar",
  "custom software development Bihar",
  "ecommerce website development Bihar",
  "project development company Bihar",
  "website banwane ke liye company",
  "app banwana hai Bihar",
  "hire software developer Bihar",
  "CRM ERP software Bihar",
  "SaaS development India",
  "digital marketing agency in Bihar",
  "Google Ads agency Bihar",
  "Meta Ads agency Bihar",
  "SEO services in Bihar",
  "IT company in Muzaffarpur",
  "software company in Chapra",
  "software company in Gopalganj",
  "software company in Gaya",
  "software company in Darbhanga",
  "software company in Bhagalpur",
  "AI solutions Bihar",
  "custom software development India",
  "online internship",
  "remote internship",
  "free internship with certificate",
  "internship with offer letter",
  "work from home internship India",
  "software internship in Bihar",
  "web development internship",
  "AI ML internship for students",
  "digital marketing internship",
  "NexoraLab Technologies internship",
];

const SEO: React.FC<SEOProps> = ({
  title: propTitle,
  description: propDescription,
  keywords: propKeywords,
  canonical: propCanonical,
  image: propImage,
  type: propType = "website",
  robots: propRobots = "index, follow",
  schema: propSchema,
  author: propAuthor = "NexoraLab Technologies",
}) => {
  const location = useLocation();
  const { seoConfig, getRouteSEO } = useSEOConfig();

  // Check if admin has configured specific SEO for this route
  const adminPageSeo = getRouteSEO(location.pathname);
  const globalSeo = seoConfig?.global;

  // Resolve final values with precedence: Admin Override -> Component Prop -> Global Default
  const finalTitle = adminPageSeo?.title || propTitle || globalSeo?.siteTitle || "NexoraLab Technologies | AI-Powered Smart Hiring & Custom Software Solutions";
  const finalDescription = adminPageSeo?.description || propDescription || globalSeo?.siteDescription || "NexoraLab Technologies builds custom enterprise software, mobile apps, CRM/ERP platforms, and AI hiring solutions.";
  
  // Resolve Keywords
  let rawKeywords = adminPageSeo?.keywords && adminPageSeo.keywords.length > 0
    ? adminPageSeo.keywords
    : propKeywords || globalSeo?.defaultKeywords || defaultKeywords;

  const keywordsString = Array.isArray(rawKeywords) ? rawKeywords.join(", ") : rawKeywords;

  // Base URL
  const baseSiteUrl = (globalSeo?.canonicalBase || SITE.website).replace(/\/+$/, "");

  // Normalize current pathname
  let cleanPathname = location.pathname;
  if (cleanPathname !== "/" && cleanPathname.endsWith("/")) {
    cleanPathname = cleanPathname.slice(0, -1);
  }

  // Canonical URL
  const canonicalUrl = adminPageSeo?.canonical || propCanonical || `${baseSiteUrl}${cleanPathname}`;

  // Open Graph Image
  const ogImageUrl = adminPageSeo?.ogImage || propImage || globalSeo?.ogImage || `${baseSiteUrl}/Circlelogo.png`;

  // Robots directive
  const finalRobots = adminPageSeo?.robots || propRobots || globalSeo?.robotsDirective || "index, follow";

  // OG Type
  const finalType = adminPageSeo?.ogType || propType || "website";

  // Author & Publisher
  const finalAuthor = globalSeo?.author || propAuthor || "NexoraLab Technologies";
  const finalPublisher = globalSeo?.publisher || "NexoraLab Technologies";

  // Geo & Local SEO metadata
  const geoRegion = globalSeo?.geoRegion || "IN-BR";
  const geoPlacename = globalSeo?.geoPlacename || "Siwan, Bihar, India";
  const geoPosition = globalSeo?.geoPosition || "26.2196;84.3567";

  // Twitter details
  const twitterHandle = globalSeo?.twitterHandle || "@nexoralab";
  const twitterCard = globalSeo?.twitterCardType || "summary_large_image";

  // Process JSON-LD Schemas
  const schemaList: string[] = [];

  if (propSchema) {
    if (Array.isArray(propSchema)) {
      propSchema.forEach((s) => schemaList.push(JSON.stringify(s)));
    } else {
      schemaList.push(JSON.stringify(propSchema));
    }
  }

  if (adminPageSeo?.schemaJson && adminPageSeo.schemaJson.trim()) {
    try {
      // Validate schema JSON string
      const parsed = JSON.parse(adminPageSeo.schemaJson);
      schemaList.push(JSON.stringify(parsed));
    } catch {
      // If raw string already
      schemaList.push(adminPageSeo.schemaJson.trim());
    }
  }

  return (
    <Helmet>
      {/* Basic Metadata */}
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />
      <meta name="keywords" content={keywordsString} />
      <meta name="author" content={finalAuthor} />
      <meta name="publisher" content={finalPublisher} />
      <meta name="robots" content={finalRobots} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Webmaster Verifications (Google & Bing) */}
      {globalSeo?.googleSiteVerification && (
        <meta name="google-site-verification" content={globalSeo.googleSiteVerification} />
      )}
      {globalSeo?.bingVerification && (
        <meta name="msvalidate.01" content={globalSeo.bingVerification} />
      )}

      {/* Geo & Location Metadata for Local Search & Discovery */}
      <meta name="geo.region" content={geoRegion} />
      <meta name="geo.placename" content={geoPlacename} />
      <meta name="geo.position" content={geoPosition} />
      <meta name="ICBM" content={geoPosition.replace(";", ", ")} />

      {/* Open Graph (Facebook / LinkedIn / WhatsApp) */}
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:type" content={finalType} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:locale:alternate" content="en_US" />

      {/* Twitter Cards */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:site" content={twitterHandle} />
      <meta name="twitter:creator" content={twitterHandle} />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={ogImageUrl} />

      {/* Structured Data / JSON-LD Schema */}
      {schemaList.map((jsonStr, idx) => (
        <script key={`schema-jsonld-${idx}`} type="application/ld+json">
          {jsonStr}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
