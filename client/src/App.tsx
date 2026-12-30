// src/App.tsx
import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/layouts/Navbar/Navbar";
import AppRoutes from "@/routes/AppRoutes";
import Footer from "@/layouts/Footer/Footer";
import NetworkBackground from "@/components/common/NetworkBackground";
import FloatingWhatsApp from "@/components/common/FloatingWhatsApp";
import AIToolSwitcher from "@/components/common/AIToolSwitcher";
import VisitorTracker from "@/components/common/VisitorTracker";
import CookieBanner from "@/components/common/CookieBanner";
import { ModalProvider } from "@/context/ModalContext";
import { SEOProvider } from "@/context/SEOContext";
import { ContentProvider } from "@/context/ContentContext";

gsap.registerPlugin(ScrollTrigger);

// AI Career Suite routes (rendered inside dedicated studio workspace band + unified top switcher)
const AI_TOOL_ROUTES = new Set([
  "/resume-analyzer",
  "/ats-score",
  "/resume-builder",
  "/portfolio-builder",
  "/skill-gap",
  "/career-coach",
  "/salary-prediction",
  "/interview",
]);

function App() {
  const location = useLocation();
  const pathname = location.pathname.replace(/\/+$/, "") || "/";
  const isAdminRoute = pathname.startsWith("/admin");
  const isPortalRoute =
    pathname === "/internship-portal" || pathname.startsWith("/internship-portal/");
  const isIsolatedRoute = isAdminRoute || isPortalRoute;
  const isAiToolRoute = AI_TOOL_ROUTES.has(pathname);

  // Smooth Lenis inertial scroll synced with GSAP ScrollTrigger (public pages only)
  useEffect(() => {
    if (isIsolatedRoute) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenis.on("scroll", ScrollTrigger.update);

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
    };
  }, [isIsolatedRoute]);

  // Reset scroll & refresh ScrollTrigger measurements on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    const id = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => clearTimeout(id);
  }, [pathname]);

  // Isolated Admin Console & Student Internship Dashboard (no Navbar / Footer)
  if (isIsolatedRoute) {
    return (
      <SEOProvider>
        <ContentProvider>
          <ModalProvider>
            <main
              className={
                isPortalRoute
                  ? "min-h-screen bg-[#F4F7FC] text-[#0A0F1F]"
                  : "min-h-screen bg-[#F6F8FC] text-[#0A0F1F]"
              }
            >
              <AppRoutes />
            </main>
          </ModalProvider>
        </ContentProvider>
      </SEOProvider>
    );
  }

  return (
    <SEOProvider>
      <ContentProvider>
        <ModalProvider>
          {!isAiToolRoute && <NetworkBackground />}
          <VisitorTracker />
          <Navbar />
          {isAiToolRoute && <AIToolSwitcher />}
          <main
            className={
              isAiToolRoute
                ? "relative z-10 min-h-screen bg-[#070B18] text-slate-100 nx-dark-surface dark -mt-16"
                : "relative z-10 min-h-screen bg-transparent text-[#0A0F1F]"
            }
          >
            <AppRoutes />
          </main>
          <div className="relative z-10">
            <Footer />
          </div>
          <CookieBanner />
          <FloatingWhatsApp />
        </ModalProvider>
      </ContentProvider>
    </SEOProvider>
  );
}

export default App;
