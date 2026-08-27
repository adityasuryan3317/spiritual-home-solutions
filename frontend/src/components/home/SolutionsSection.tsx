'use client';

import React, { useState } from 'react';
import { END_TO_END_SOLUTIONS } from '@/lib/constants';
import {
  Sparkles,
  Check,
  ArrowRight,
  Layers,
  Utensils,
  DoorClosed,
  Armchair,
  Bed,
  Baby,
  UtensilsCrossed,
  Briefcase,
  Flame,
  SunMedium,
  DoorOpen,
  Bath
} from 'lucide-react';

interface SolutionsSectionProps {
  onOpenConsultation: () => void;
}

const DOODLE_ICONS: Record<string, React.ElementType> = {
  kitchens: Utensils,
  living: Armchair,
  wardrobes: DoorClosed,
  'kids-bedroom': Baby,
  'guest-bedroom': Bed,
  dining: UtensilsCrossed,
  study: Briefcase,
  mandir: Flame,
  balcony: SunMedium,
  foyer: DoorOpen,
  bathrooms: Bath,
};

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ onOpenConsultation }) => {
  const [activeCategory, setActiveCategory] = useState<string>(END_TO_END_SOLUTIONS[0].id);

  const currentSolution = END_TO_END_SOLUTIONS.find((s) => s.id === activeCategory) || END_TO_END_SOLUTIONS[0];

  return (
    <section className="py-20 sm:py-28 bg-[#0A0D14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-3 border border-[#D4AF37]/30">
            <Layers className="w-3.5 h-3.5 text-[#D4AF37]" /> Full Spectrum Interior Works
          </div>
          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            End-to-End <span className="gold-gradient-text italic font-normal">Interior Designs</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Every millimeter planned, manufactured in our precision factory, and installed with surgical care.
          </p>
        </div>

        {/* Category Pill Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {END_TO_END_SOLUTIONS.map((sol) => {
            const Icon = DOODLE_ICONS[sol.id] || Sparkles;
            const isActive = activeCategory === sol.id;
            return (
              <button
                key={sol.id}
                onClick={() => setActiveCategory(sol.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14] shadow-[0_4px_20px_rgba(212,175,55,0.35)] scale-105 border border-[#D4AF37]'
                    : 'bg-[#111622] text-white border border-white/10 hover:border-[#D4AF37]/40 hover:bg-[#161B26]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#0A0D14]' : 'text-[#D4AF37]'}`} />
                <span>{sol.title}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Solution Showcase Card */}
        <div className="bg-[#111622]/90 rounded-3xl sm:rounded-[2.5rem] shadow-2xl border border-[#D4AF37]/30 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Left Visual */}
          <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-auto min-h-[380px] bg-neutral-900 overflow-hidden">
            <img
              src={currentSolution.image}
              alt={currentSolution.title}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105 opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111622] via-black/30 to-transparent" />
            <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-[#0A0D14]/90 backdrop-blur-md text-xs font-extrabold text-[#D4AF37] shadow-md border border-[#D4AF37]/40">
              {currentSolution.count}
            </div>
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-xs uppercase font-extrabold text-[#D4AF37] tracking-widest block mb-1">
                {currentSolution.tagline}
              </span>
              <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-white">
                {currentSolution.title}
              </h3>
            </div>
          </div>

          {/* Right Details */}
          <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#D4AF37] mb-2">
                Bespoke Engineering
              </div>
              <h4 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-white mb-3">
                {currentSolution.title}
              </h4>
              <p className="text-sm text-[#94A3B8] leading-relaxed mb-6 font-normal">
                {currentSolution.desc}
              </p>

              {/* Key Features list */}
              <div className="space-y-3 mb-8">
                <div className="text-xs font-extrabold text-white uppercase tracking-wider">
                  Highlights Included
                </div>
                {currentSolution.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#E2E8F0] font-medium">
                    <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center flex-shrink-0 border border-[#D4AF37]/40">
                      <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={onOpenConsultation}
                className="btn-shiny w-full sm:w-auto flex-1 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14] font-bold text-xs sm:text-sm hover:from-[#E5C07B] hover:to-[#D4AF37] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#0A0D14]" />
                <span>Customize {currentSolution.title}</span>
              </button>
              <a
                href="#calculator"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/10 text-white font-bold text-xs sm:text-sm hover:bg-white/20 transition-all border border-[#D4AF37]/30 flex items-center justify-center gap-1.5"
              >
                <span>Calculate</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
