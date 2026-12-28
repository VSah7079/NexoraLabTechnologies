// src/App.tsx
import React from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/layouts/Navbar/Navbar";
import AppRoutes from "@/routes/AppRoutes";
import Footer from "@/layouts/Footer/Footer";
import NetworkBackground from "@/components/common/NetworkBackground";
import FloatingWhatsApp from "@/components/common/FloatingWhatsApp";
import { ModalProvider } from "@/context/ModalContext";
import { SEOProvider } from "@/context/SEOContext";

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
