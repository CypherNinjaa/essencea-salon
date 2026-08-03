"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";

export function WhatsAppButton() {
  return (
    <motion.a
      href={`${siteConfig.whatsappUrl}?text=${encodeURIComponent(
        "Hi! I'd like to book an appointment at Essencea Salon."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 md:bottom-8 right-4 md:right-6 z-40 group"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring" />

      {/* Gold accent ring */}
      <span className="absolute -inset-1 rounded-full border-2 border-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Main button */}
      <span className="relative w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-[#25D366]/30">
        <MessageCircle className="w-7 h-7 text-white" fill="white" />
      </span>
    </motion.a>
  );
}
