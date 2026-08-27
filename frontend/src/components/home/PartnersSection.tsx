'use client';

import React from 'react';
import { BRAND_PARTNERS } from '@/lib/constants';
import { ShieldCheck, Award } from 'lucide-react';

export const PartnersSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#0A0D14] border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-2 border border-[#D4AF37]/30">
            <Award className="w-4 h-4 text-[#D4AF37]" /> Certified Genuine Materials
          </div>
          <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-white">
            Built Exclusively With <span className="gold-gradient-text italic font-normal">World-Class Brands</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 font-medium">
            Zero counterfeit materials. 100% authentic factory supply with verifiable manufacturer warranty certificates.
          </p>
        </div>

        {/* Brand Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {BRAND_PARTNERS.map((brand, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#111622]/90 border border-white/10 shadow-md hover:shadow-[0_8px_24px_rgba(212,175,55,0.2)] hover:border-[#D4AF37]/70 transition-all flex flex-col items-center justify-center text-center group glow-on-hover"
            >
              <div className="font-serif-luxury font-extrabold text-lg sm:text-xl text-white tracking-widest uppercase group-hover:text-[#D4AF37] transition-colors">
                {brand.logoText}
              </div>
              <div className="text-[10px] text-[#94A3B8] font-semibold mt-1">
                {brand.category}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
