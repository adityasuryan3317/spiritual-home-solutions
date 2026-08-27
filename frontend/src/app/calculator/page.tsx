'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingCTA } from '@/components/layout/FloatingCTA';
import { CalculatorSection } from '@/components/home/CalculatorSection';
import { FAQSection } from '@/components/home/FAQSection';
import { ConsultationModal } from '@/components/modals/ConsultationModal';
import { StudioVisitModal } from '@/components/modals/StudioVisitModal';
import { Calculator } from 'lucide-react';

export default function CalculatorPage() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [studioVisitOpen, setStudioVisitOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#0A0D14] text-[#FAF8F5]">
      <Navbar
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenStudioVisit={() => setStudioVisitOpen(true)}
      />

      {/* Hero Header for Calculator */}
      <section className="pt-32 pb-12 bg-[#0A0D14] text-white relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111622] text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-4 border border-[#D4AF37]/40">
            <Calculator className="w-4 h-4 text-[#D4AF37]" /> Instant BOQ Calculator
          </div>
          <h1 className="font-serif-luxury font-bold text-4xl sm:text-6xl text-white tracking-tight">
            Calculate Your <span className="gold-gradient-text italic font-normal">Interior Cost</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#94A3B8] max-w-2xl mx-auto leading-relaxed font-light">
            Select your home layout, choose your rooms, and customize your material luxury tier to get an instant transparent estimate.
          </p>
        </div>
      </section>

      {/* Main Interactive Calculator */}
      <CalculatorSection onOpenConsultation={() => setConsultationOpen(true)} />

      {/* FAQs */}
      <FAQSection onOpenConsultation={() => setConsultationOpen(true)} />

      {/* Footer & Floating CTA */}
      <Footer
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenStudioVisit={() => setStudioVisitOpen(true)}
      />
      <FloatingCTA
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenStudioVisit={() => setStudioVisitOpen(true)}
      />

      {/* Modals */}
      <ConsultationModal isOpen={consultationOpen} onClose={() => setConsultationOpen(false)} />
      <StudioVisitModal isOpen={studioVisitOpen} onClose={() => setStudioVisitOpen(false)} />
    </main>
  );
}
