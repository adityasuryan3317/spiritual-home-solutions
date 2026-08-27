'use client';

import React from 'react';
import { MILESTONE_ROADMAP } from '@/lib/constants';
import { CheckCircle2, Clock, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';

export const MilestoneSection: React.FC = () => {
  return (
    <section id="milestones" className="py-20 sm:py-28 bg-[#0A0D14] text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-[#E5C07B]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#111622] text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-3 border border-[#D4AF37]/40">
            <Clock className="w-4 h-4 text-[#D4AF37]" /> 45-Day Handover Guarantee
          </div>
          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            From Design to Move-in, <span className="gold-gradient-text italic font-normal">Step by Step</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Zero financial anxiety. Every rupee is tied to verified milestone deliverables with complete factory-to-site tracking.
          </p>
        </div>

        {/* Milestone Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {MILESTONE_ROADMAP.map((m, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-[#111622]/90 border border-white/10 hover:border-[#D4AF37]/70 transition-all duration-500 flex flex-col justify-between relative group hover:shadow-[0_10px_30px_rgba(212,175,55,0.2)]"
            >
              <div>
                {/* Milestone percentage badge */}
                <div className="inline-flex min-w-[52px] h-11 px-3.5 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#AA820A] text-[#0A0D14] font-bold text-xs sm:text-sm items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-md whitespace-nowrap tracking-wide">
                  {m.percentage}
                </div>

                <h3 className="font-serif-luxury font-bold text-xl text-white mb-2">
                  {m.title}
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed mb-4 font-normal">
                  {m.desc}
                </p>
              </div>

              {/* Deliverable Box */}
              <div className="pt-3 border-t border-white/10">
                <div className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-wider mb-1">
                  Deliverable
                </div>
                <div className="text-xs text-white/90 font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                  <span>{m.deliverable}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantee Banner Box */}
        <div className="mt-12 p-6 rounded-2xl bg-[#111622] border border-[#D4AF37]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] flex-shrink-0 border border-[#D4AF37]/40">
              <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div>
              <div className="font-bold text-sm text-white">45-Day Handover Or We Pay Rent Assurance</div>
              <div className="text-xs text-[#94A3B8]">If we delay your modular handover, we pay ₹1,000 per day of delay directly to your account.</div>
            </div>
          </div>
          <a
            href="#calculator"
            className="btn-shiny px-7 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14] font-bold text-xs hover:from-[#E5C07B] hover:to-[#D4AF37] transition-all flex items-center gap-1.5 flex-shrink-0 shadow-md"
          >
            <span>Start Your 45-Day Clock</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
