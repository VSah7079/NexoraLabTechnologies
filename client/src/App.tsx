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
import { ModalProvider } from "@/context/ModalContext";
import { SEOProvider } from "@/context/SEOContext";

gsap.registerPlugin(ScrollTrigger);

// Core routes redesigned with the new Architectural Light-First Studio system
const LIGHT_ROUTES = new Set([
  "/",
  "/home",
  "/about",
  "/services",
  "/divisions",
  "/portfolio",
  "/projects",
  "/contact",
  "/quote",
  "/request-quote",
]);

function App() {
  const location = useLocation();
  const pathname = location.pathname.replace(/\/+$/, "") || "/";
  const isAdminRoute = pathname.startsWith("/admin");
  const isLightRoute = LIGHT_ROUTES.has(pathname);

  // Smooth Lenis inertial scroll synced with GSAP ScrollTrigger (public pages only)
  useEffect(() => {
    if (isAdminRoute) return;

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
  }, [isAdminRoute]);

  // Reset scroll & refresh ScrollTrigger measurements on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    const id = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => clearTimeout(id);
  }, [pathname]);

  // Isolated Admin Console (zero public chrome)
  if (isAdminRoute) {
    return (
      <SEOProvider>
        <ModalProvider>
          <main className="min-h-screen bg-[#070B18] text-slate-100 nx-dark-surface dark">
            <AppRoutes />
          </main>
        </ModalProvider>
      </SEOProvider>
    );
  }

  return (
    <SEOProvider>
      <ModalProvider>
        {isLightRoute ? <NetworkBackground /> : null}
        <Navbar />
        <main
          className={
            isLightRoute
              ? "min-h-screen bg-transparent text-[#0A0F1F]"
              : "min-h-screen bg-[#070B18] text-slate-100 nx-dark-surface dark"
          }
        >
          <AppRoutes />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </ModalProvider>
    </SEOProvider>
  );
}

export default App;
