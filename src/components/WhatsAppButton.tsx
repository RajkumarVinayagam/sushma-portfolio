"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/data/site";

export default function WhatsAppButton() {
  return (
    <motion.a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sushma on WhatsApp"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full bg-[#25D366] py-3 pl-3.5 pr-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_10px_24px_-10px_rgba(37,211,102,0.8)] sm:bottom-6 sm:right-6"
    >
      <MessageCircle size={20} aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
    </motion.a>
  );
}
