'use client';

import React from 'react';
import { HOW_WE_SERVE_STEPS } from '@/lib/constants';
import { Sparkles, Users, Layers, Sliders, FileCheck, ArrowRight } from 'lucide-react';

interface HowWeServeSectionProps {
  onOpenConsultation: () => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Users,
  Sparkles,
  Layers,
  Sliders,
  FileCheck,
};

export const HowWeServeSection: React.FC<HowWeServeSectionProps> = ({ onOpenConsultation }) => {
  return (
    <section id="how-we-serve" className="py-20 sm:py-28 bg-[#0A0D14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-3 border border-[#D4AF37]/30">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> Our 5-Step Seamless Journey
          </div>
          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            How We <span className="gold-gradient-text italic font-normal">Serve You</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            From first design discovery to 3D VR simulations and transparent BOQ estimates, experience an effortless bespoke journey.
          </p>
        </div>

        {/* 5-Step Horizontal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 relative">
          {HOW_WE_SERVE_STEPS.map((item, idx) => {
            const IconComponent = ICON_MAP[item.icon] || Sparkles;
            return (
              <div
                key={idx}
                className="group relative p-6 rounded-3xl bg-[#111622]/90 border border-white/10 hover:border-[#D4AF37]/70 shadow-md hover:shadow-[0_12px_32px_rgba(212,175,55,0.2)] transition-all duration-500 flex flex-col justify-between glow-on-hover"
              >
                {/* Step badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 group-hover:bg-[#D4AF37] text-[#D4AF37] group-hover:text-[#0A0D14] flex items-center justify-center transition-colors shadow-xs border border-white/10">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="font-serif-luxury font-extrabold text-2xl text-[#D4AF37]/40 group-hover:text-[#D4AF37] transition-colors">
                    {item.step}
                  </span>
                </div>

                <div>
                  <div className="inline-block text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider mb-1.5">
                    {item.badge}
                  </div>
                  <h3 className="font-serif-luxury font-bold text-lg text-white mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#94A3B8] leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom line accent */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-bold text-[#94A3B8] group-hover:text-[#D4AF37]">
                  <span>Step {idx + 1} of 5</span>
                  <span className="text-xs group-hover:translate-x-1 transition-transform">&rarr;</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Shiny CTA banner */}
        <div className="mt-14 p-8 rounded-3xl bg-[#111622] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl border border-[#D4AF37]/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <h4 className="font-serif-luxury font-bold text-2xl text-white">
              Ready to meet your dedicated interior architect?
            </h4>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 font-light">
              Book a complimentary online or in-studio session with free 3D floorplan analysis.
            </p>
          </div>

          <button
            onClick={onOpenConsultation}
            className="btn-shiny relative z-10 px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14] font-bold text-xs sm:text-sm hover:from-[#E5C07B] hover:to-[#D4AF37] transition-all shadow-lg active:scale-95 flex items-center gap-2 cursor-pointer flex-shrink-0"
          >
            <Sparkles className="w-4 h-4 text-[#0A0D14]" />
            <span>Book Free Step 1 Session</span>
          </button>
        </div>
      </div>
    </section>
  );
};
