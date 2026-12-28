import React, { Suspense, lazy } from "react";
import { Route, Routes, Navigate, Link } from "react-router-dom";
import SEO from "@/components/common/SEO";

// Eager Home components for instant LCP
import {
  Hero,
  About,
  Services,
  Process,
  Portfolio,
  Industries,
  Pricing,
  WhyChooseUs,
  TechnologyPartners,
  Testimonials,
  Insights,
  FAQ,
  ContactCTA,
} from "@/components/home";

// Lazy-loaded public agency pages (route code-splitting)
const Landing = lazy(() => import("../pages/Landing/Landing"));
const AboutUs = lazy(() => import("../pages/About/AboutUs"));
const ServicesPage = lazy(() => import("../pages/Services/ServicesPage"));
const PortfolioPage = lazy(() => import("../pages/Portfolio/PortfolioPage"));
const SolutionsPage = lazy(() => import("../pages/Solutions/SolutionsPage"));
const ProductsPage = lazy(() => import("../pages/Products/ProductsPage"));
const PricingPage = lazy(() => import("../pages/Pricing/PricingPage"));
const ResourcesPage = lazy(() => import("../pages/Resources/ResourcesPage"));
const InsightsPage = lazy(() => import("../pages/Insights/InsightsPage"));
const TestimonialsPage = lazy(() => import("../pages/Testimonials/TestimonialsPage"));
const ContactPage = lazy(() => import("../pages/Contact/ContactPage"));
const QuotePage = lazy(() => import("../pages/Quote/QuotePage"));
const Meeting = lazy(() => import("../pages/Meeting/Meeting"));
const Careers = lazy(() => import("@/components/home/Careers"));
const InternshipApplyPage = lazy(() => import("../pages/Internships/InternshipApplyPage"));

// Legal pages
const PrivacyPolicy = lazy(() => import("../pages/Legal/PrivacyPolicy"));
const TermsOfService = lazy(() => import("../pages/Legal/TermsOfService"));
const RefundPolicy = lazy(() => import("../pages/Legal/RefundPolicy"));

// AI Career Tools (heavy — lazy loaded)
const ResumeAnalyzer = lazy(() => import("../pages/ResumeAnalyzer/ResumeAnalyzer"));
const ATSScore = lazy(() => import("../pages/ATSScore/ATSScore"));
const ResumeBuilder = lazy(() => import("../pages/ResumeBuilder/ResumeBuilder"));
const PortfolioBuilder = lazy(() => import("../pages/PortfolioBuilder/PortfolioBuilder"));
const SkillGap = lazy(() => import("../pages/SkillGap/SkillGap"));
const CareerCoach = lazy(() => import("../pages/CareerCoach/CareerCoach"));
const SalaryPrediction = lazy(() => import("../pages/SalaryPrediction/SalaryPrediction"));
const Interview = lazy(() => import("../pages/Interview/Interview"));

// Admin CMS (completely isolated chunk)
const AdminLogin = lazy(() => import("../pages/Admin/AdminLogin"));
const AdminDashboard = lazy(() => import("../pages/Admin/AdminDashboard"));
const AdminSubmissions = lazy(() => import("../pages/Admin/AdminSubmissions"));
const AdminServicesCMS = lazy(() => import("../pages/Admin/AdminServicesCMS"));
const AdminProductsCMS = lazy(() => import("../pages/Admin/AdminProductsCMS"));
const AdminPortfolioCMS = lazy(() => import("../pages/Admin/AdminPortfolioCMS"));
const AdminInsightsCMS = lazy(() => import("../pages/Admin/AdminInsightsCMS"));
const AdminTestimonialsCMS = lazy(() => import("../pages/Admin/AdminTestimonialsCMS"));
const AdminFaqCMS = lazy(() => import("../pages/Admin/AdminFaqCMS"));
const AdminSectionsCMS = lazy(() => import("../pages/Admin/AdminSectionsCMS"));
const AdminCareersCMS = lazy(() => import("../pages/Admin/AdminCareersCMS"));
const AdminResourcesCMS = lazy(() => import("../pages/Admin/AdminResourcesCMS"));
const AdminSeoCMS = lazy(() => import("../pages/Admin/AdminSeoCMS"));
const AdminSettings = lazy(() => import("../pages/Admin/AdminSettings"));
const AdminVisitors = lazy(() => import("../pages/Admin/AdminVisitors"));

const RouteLoader = () => (
  <div className="flex min-h-[60vh] items-center justify-center bg-transparent pt-24">
    <div className="flex items-center gap-3">
      <span className="h-2.5 w-2.5 rounded-[2px] bg-[#00B8FF] animate-pulse" />
      <span className="h-2.5 w-2.5 rounded-[2px] bg-[#0052FF] animate-pulse [animation-delay:120ms]" />
      <span className="h-2.5 w-2.5 rounded-[2px] bg-[#5B2EFF] animate-pulse [animation-delay:240ms]" />
    </div>
  </div>
);

const HomePage = () => (
  <>
    <Hero />
    <About />
    <Services />
    <Process />
    <Portfolio />
    <Industries />
    <Pricing compact />
    <WhyChooseUs />
    <TechnologyPartners />
    <Testimonials />
    <Insights />
    <FAQ />
    <ContactCTA />
  </>
);

const HomePageWithSEO = () => {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "NexoraLab Technologies",
    alternateName: ["NexoraLab", "NexoraLab Tech", "Nexora Lab Technologies"],
    url: "https://nexoralabtechnologies.in",
    logo: "https://nexoralabtechnologies.in/Circlelogo.png",
    description:
      "Software engineering & AI product studio headquartered in Siwan, Bihar, India. Custom web apps, mobile platforms, cloud systems, and applied AI tools.",
    founder: { "@type": "Person", name: "Vikram Sah" },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Siwan",
      addressLocality: "Siwan",
      addressRegion: "Bihar",
      postalCode: "841226",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91 7079884369",
      contactType: "customer service",
      email: "nexoralabtechnologies@gmail.com",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  };

  return (
    <>
      <SEO
        title="NexoraLab Technologies — Software Engineering & AI Product Studio"
        description="NexoraLab Technologies designs, architects, and ships custom web platforms, mobile apps, cloud infrastructure, and practical AI systems."
        keywords={[
          "NexoraLab Technologies",
          "software development studio",
          "custom web application development",
          "mobile app development Flutter React Native",
          "AI product engineering",
          "software company in Siwan Bihar",
        ]}
        schema={[orgSchema]}
      />
      <HomePage />
    </>
  );
};

const NotFound = () => (
  <div className="flex min-h-[75vh] items-center justify-center px-4 pt-32 pb-20">
    <SEO
      title="404 - Page Not Found | NexoraLab Technologies"
      description="The page you are looking for does not exist on NexoraLab Technologies."
      robots="noindex, follow"
    />
    <div className="text-center rounded-3xl border border-[#E2E8F0] bg-[#F6F8FC] p-10 sm:p-14 max-w-lg w-full">
      <h1 className="text-7xl md:text-8xl font-bold tracking-[-0.05em] gradient-text font-['Space_Grotesk']">
        404
      </h1>
      <p className="mt-4 text-2xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
        Page not found
      </p>
      <p className="mt-2 text-sm text-[#475569]">
        This route doesn&apos;t exist or has been moved.
      </p>
      <Link to="/" className="nx-btn-primary mt-8">
        Back to Home
      </Link>
    </div>
  </div>
);

const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<RouteLoader />}>
      <Routes>
        {/* Home */}
        <Route path="/" element={<HomePageWithSEO />} />
        <Route path="/home" element={<HomePageWithSEO />} />
        <Route path="/landing" element={<Landing />} />

        {/* Core Agency Pages */}
        <Route path="/about" element={<AboutUs />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/divisions" element={<ServicesPage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/projects" element={<PortfolioPage />} />

        {/* Studio & Growth */}
        <Route path="/careers" element={<Careers />} />
        <Route path="/internships" element={<Careers />} />
        <Route path="/internships/apply" element={<InternshipApplyPage />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/reviews" element={<TestimonialsPage />} />
        <Route path="/client-reviews" element={<TestimonialsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/quote" element={<QuotePage />} />
        <Route path="/request-quote" element={<QuotePage />} />
        <Route path="/meeting" element={<Meeting />} />

        {/* Legal */}
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/terms-and-conditions" element={<TermsOfService />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/refund" element={<RefundPolicy />} />
        <Route path="/cancellation-refund" element={<RefundPolicy />} />

        {/* AI Career Suite */}
        <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
        <Route path="/ats-score" element={<ATSScore />} />
        <Route path="/resume-builder" element={<ResumeBuilder />} />
        <Route path="/portfolio-builder" element={<PortfolioBuilder />} />
        <Route path="/skill-gap" element={<SkillGap />} />
        <Route path="/career-coach" element={<CareerCoach />} />
        <Route path="/salary-prediction" element={<SalaryPrediction />} />
        <Route path="/interview" element={<Interview />} />

        {/* Admin Panel */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<Navigate to="/admin" replace />} />
        <Route path="/admin/submissions" element={<AdminSubmissions />} />
        <Route path="/admin/sections" element={<AdminSectionsCMS />} />
        <Route path="/admin/services" element={<AdminServicesCMS />} />
        <Route path="/admin/products" element={<AdminProductsCMS />} />
        <Route path="/admin/resources" element={<AdminResourcesCMS />} />
        <Route path="/admin/portfolio" element={<AdminPortfolioCMS />} />
        <Route path="/admin/careers" element={<AdminCareersCMS />} />
        <Route path="/admin/insights" element={<AdminInsightsCMS />} />
        <Route path="/admin/testimonials" element={<AdminTestimonialsCMS />} />
        <Route path="/admin/faqs" element={<AdminFaqCMS />} />
        <Route path="/admin/seo" element={<AdminSeoCMS />} />
        <Route path="/admin/visitors" element={<AdminVisitors />} />
        <Route path="/admin/settings" element={<AdminSettings />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
