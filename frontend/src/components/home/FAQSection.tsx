'use client';

import React, { useState } from 'react';
import { FAQS } from '@/lib/constants';
import { ChevronDown, HelpCircle, PhoneCall, Sparkles } from 'lucide-react';

interface FAQSectionProps {
  onOpenConsultation: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onOpenConsultation }) => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#0A0D14] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-3 border border-[#D4AF37]/30">
            <HelpCircle className="w-4 h-4 text-[#D4AF37]" /> Clarity & Transparency
          </div>
          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Frequently Asked <span className="gold-gradient-text italic font-normal">Questions</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Everything you need to know about our design process, 45-day guarantee, warranty, and pricing.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`bg-[#111622]/90 rounded-2xl sm:rounded-3xl border transition-all shadow-md ${
                  isOpen ? 'border-[#D4AF37] shadow-[0_4px_20px_rgba(212,175,55,0.15)]' : 'border-white/10 hover:border-[#D4AF37]/40'
                }`}
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div>
                    <span className="text-[10px] uppercase font-extrabold text-[#D4AF37] tracking-wider block mb-1">
                      {faq.category}
                    </span>
                    <h3 className="font-serif-luxury font-bold text-base sm:text-lg text-white">
                      {faq.question}
                    </h3>
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform ${
                    isOpen ? 'rotate-180 bg-[#D4AF37] text-[#0A0D14]' : 'bg-white/10 text-white'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-[#94A3B8] leading-relaxed border-t border-white/10 pt-4 animate-in fade-in font-normal">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions card */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#111622] text-white border border-[#D4AF37]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-xl">
          <div>
            <div className="font-serif-luxury font-bold text-lg text-white">Still have questions about your floorplan?</div>
            <div className="text-xs text-[#94A3B8] mt-0.5 font-light">Speak with a design architect or visit our experience centre.</div>
          </div>
          <div className="flex gap-2.5">
            <a
              href="tel:18004199999"
              className="px-5 py-2.5 rounded-full bg-white/10 text-white font-bold text-xs border border-white/20 hover:bg-white/20 transition-all flex items-center gap-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#D4AF37]" /> Call 1800-419-9999
            </a>
            <button
              onClick={onOpenConsultation}
              className="btn-shiny px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14] font-bold text-xs hover:from-[#E5C07B] hover:to-[#D4AF37] transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#0A0D14]" /> Book Session
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
