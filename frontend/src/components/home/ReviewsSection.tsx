'use client';

import React, { useState } from 'react';
import { TESTIMONIALS } from '@/lib/constants';
import { Star, Quote, CheckCircle2, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((curr) => (curr === 0 ? TESTIMONIALS.length - 1 : curr - 1));
  const next = () => setActiveIndex((curr) => (curr === TESTIMONIALS.length - 1 ? 0 : curr + 1));

  const activeReview = TESTIMONIALS[activeIndex];

  return (
    <section className="py-20 sm:py-28 bg-[#0A0D14] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Luxury Quote Banner */}
        <div className="mb-20 p-8 sm:p-14 rounded-3xl bg-[#111622] text-white relative overflow-hidden shadow-2xl text-center border border-[#D4AF37]/30">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-4 border border-[#D4AF37]/30">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> The Spiritual Home Philosophy
          </div>

          <blockquote className="font-serif-luxury text-2xl sm:text-4xl md:text-5xl font-normal leading-tight max-w-3xl mx-auto italic text-white">
            "Once you design with Spiritual Home, you <span className="gold-gradient-text">never say goodbye</span> to perfection."
          </blockquote>

          <p className="mt-4 text-xs sm:text-sm text-[#94A3B8] max-w-xl mx-auto font-light leading-relaxed">
            Every home we craft becomes a permanent sanctuary built with German engineering, Vastu alignment, and generational durability.
          </p>
        </div>

        {/* Homeowner Reviews Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-3 border border-[#D4AF37]/30">
            <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" /> Verified Homeowners
          </div>
          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Stories From <span className="gold-gradient-text italic font-normal">Our Families</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Rated 4.9/5 across 2,000+ luxury apartments, penthouses, and villas.
          </p>
        </div>

        {/* Featured Testimonial Carousel */}
        <div className="max-w-4xl mx-auto bg-[#111622]/90 rounded-3xl sm:rounded-[2.5rem] shadow-2xl border border-[#D4AF37]/30 p-8 sm:p-14 relative glow-on-hover backdrop-blur-md">
          <Quote className="w-14 h-14 text-[#D4AF37]/20 absolute top-8 right-8 pointer-events-none" />

          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* User Avatar */}
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-[#D4AF37] shadow-xl flex-shrink-0">
              <img
                src={activeReview.image}
                alt={activeReview.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="flex-1 text-center md:text-left">
              {/* Stars */}
              <div className="flex items-center justify-center md:justify-start gap-1 mb-3">
                {[...Array(activeReview.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
                ))}
              </div>

              {/* Quote */}
              <p className="font-serif-luxury text-base sm:text-xl text-white leading-relaxed italic mb-6">
                "{activeReview.quote}"
              </p>

              {/* Author details */}
              <div>
                <h4 className="font-bold text-base sm:text-lg text-white flex items-center justify-center md:justify-start gap-2">
                  <span>{activeReview.name}</span>
                  {activeReview.verified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-0.5 rounded-full border border-[#D4AF37]/30">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" /> Verified Homeowner
                    </span>
                  )}
                </h4>
                <div className="text-xs text-[#94A3B8] font-medium mt-1">
                  {activeReview.property} &bull; {activeReview.city} &bull; Led by {activeReview.designer}
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    activeIndex === i ? 'w-8 bg-[#D4AF37]' : 'w-2.5 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D4AF37] text-white hover:text-[#0A0D14] border border-white/10 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D4AF37] text-white hover:text-[#0A0D14] border border-white/10 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
