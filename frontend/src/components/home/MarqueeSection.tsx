'use client';

import React from 'react';
import { ShieldCheck, Award, Clock, Sparkles, CheckCircle2, Star } from 'lucide-react';

const TICKER_ITEMS = [
  { text: '2,000+ Luxury Homes Completed', icon: Award },
  { text: 'Flat 5-Year Comprehensive Warranty', icon: ShieldCheck },
  { text: 'Guaranteed 45-Day Move-in or We Pay Rent', icon: Clock },
  { text: '100% Photorealistic 3D VR Walkthrough', icon: Sparkles },
  { text: 'Zero Hidden Costs • Fixed BOQ Assurance', icon: CheckCircle2 },
  { text: 'German Precision Blum & Hettich Hardware', icon: Star },
  { text: 'ISO 9001 Factory Automation & Laser Edge-banding', icon: Award },
  { text: 'Bespoke Italian Veneer & Marine Ply Standards', icon: ShieldCheck },
];

export const MarqueeSection: React.FC = () => {
  return (
    <section className="bg-[#0D111A] text-white py-4 overflow-hidden border-y border-[#D4AF37]/20 select-none shadow-inner">
      <div className="flex w-full overflow-hidden">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
          {TICKER_ITEMS.concat(TICKER_ITEMS).map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-wide">
                <div className="w-6 h-6 rounded-full bg-[#D4AF37]/15 flex items-center justify-center flex-shrink-0 border border-[#D4AF37]/40">
                  <Icon className="w-3.5 h-3.5 text-[#D4AF37]" />
                </div>
                <span className="text-white">{item.text}</span>
                <span className="text-[#D4AF37]/60 ml-8 text-base">✦</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
