'use client';

import React, { useState } from 'react';
import { Sparkles, PhoneCall, MessageCircle } from 'lucide-react';

interface FloatingCTAProps {
  onOpenConsultation: () => void;
  onOpenStudioVisit: () => void;
}

export const FloatingCTA: React.FC<FloatingCTAProps> = ({ onOpenConsultation, onOpenStudioVisit }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed right-5 sm:right-8 bottom-6 sm:bottom-8 z-40 flex flex-col items-end gap-3">
      {/* Secondary quick WhatsApp / Phone call pill */}
      <a
        href="https://wa.me/911752994445?text=Hi%20Spiritual%20Home%20Solutions%2C%20I%20want%20to%20know%20more%20about%20interior%20design%20services"
        target="_blank"
        rel="noopener noreferrer"
        className="glass-panel text-white px-3.5 py-2 rounded-full text-xs font-bold shadow-xl hover:shadow-2xl flex items-center gap-2 border border-[#D4AF37]/30 transition-all hover:scale-105 active:scale-95 group glow-on-hover bg-[#111622]/90 backdrop-blur-md"
      >
        <div className="w-5 h-5 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xs">
          <MessageCircle className="w-3.5 h-3.5 fill-white text-transparent" />
        </div>
        <span className="hidden sm:inline group-hover:underline text-[#E2E8F0]">WhatsApp Us</span>
      </a>

      {/* Main expandable consultation button */}
      <button
        onClick={onOpenConsultation}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative flex items-center justify-center bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14] rounded-full shadow-[0_12px_32px_rgba(212,175,55,0.45)] hover:from-[#E5C07B] hover:to-[#D4AF37] transition-all duration-300 ease-out h-14 cursor-pointer overflow-hidden border border-[#D4AF37]/40 pulse-gold btn-shiny font-bold"
        style={{
          width: isHovered ? '240px' : '56px',
        }}
        aria-label="Book Free Consultation"
      >
        {/* Animated sparkling background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

        {/* Text revealed when expanded */}
        <span
          className={`font-bold text-xs sm:text-sm whitespace-nowrap pl-5 pr-2 transition-opacity duration-200 flex items-center gap-1.5 ${
            isHovered ? 'opacity-100' : 'opacity-0 hidden'
          }`}
        >
          <span>Book Free 3D Session</span>
        </span>

        {/* Icon in circular badge */}
        <div className="w-14 h-14 flex items-center justify-center flex-shrink-0 text-[#0A0D14]">
          <Sparkles className="w-6 h-6 animate-pulse text-[#0A0D14]" />
        </div>
      </button>
    </div>
  );
};
