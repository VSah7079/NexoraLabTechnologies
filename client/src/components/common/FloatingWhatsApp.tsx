import React from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { motion } from "framer-motion";

const FloatingWhatsApp: React.FC = () => {
  const whatsappUrl =
    "https://wa.me/916361702571?text=Hi%20NexoraLab%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20software%20project%20with%20your%20team.";

  return (
    <div className="fixed bottom-5 right-5 z-[999] flex items-center group">
      <div className="hidden sm:block mr-3 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0A0F1F] shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
        Chat on WhatsApp
      </div>

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-[0_8px_24px_-4px_rgba(22,163,74,0.45)] transition-colors hover:bg-[#15803D]"
      >
        <FaWhatsapp className="text-2xl" />
      </motion.a>
    </div>
  );
};

export default FloatingWhatsApp;
