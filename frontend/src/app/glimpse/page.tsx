'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingCTA } from '@/components/layout/FloatingCTA';
import { GlimpseSection } from '@/components/home/GlimpseSection';
import { ReviewsSection } from '@/components/home/ReviewsSection';
import { ConsultationModal } from '@/components/modals/ConsultationModal';
import { StudioVisitModal } from '@/components/modals/StudioVisitModal';
import { ProjectDetailModal } from '@/components/modals/ProjectDetailModal';
import { ProjectCaseStudy } from '@/types';
import { Eye } from 'lucide-react';

export default function GlimpsePage() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [studioVisitOpen, setStudioVisitOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  return (
    <main className="min-h-screen bg-[#0A0D14] text-[#FAF8F5]">
      <Navbar
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenStudioVisit={() => setStudioVisitOpen(true)}
      />

      {/* Hero Header for Inspiration Gallery */}
      <section className="pt-32 pb-16 bg-[#0A0D14] text-white relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111622] text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-4 border border-[#D4AF37]/40">
            <Eye className="w-4 h-4 text-[#D4AF37]" /> Inspiration Gallery & Renders
          </div>
          <h1 className="font-serif-luxury font-bold text-4xl sm:text-6xl text-white tracking-tight">
            Real Homes & <span className="gold-gradient-text italic font-normal">Photorealistic Renders</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#94A3B8] max-w-2xl mx-auto leading-relaxed font-light">
            Browse through real completed projects across Bangalore, Mumbai, Pune, Delhi NCR, and Hyderabad.
          </p>
        </div>
      </section>

      {/* Filterable Inspiration Gallery */}
      <GlimpseSection onSelectProject={(p) => setSelectedProject(p)} />

      {/* Customer Reviews & Quotes */}
      <ReviewsSection />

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
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBookConsultation={() => {
          setSelectedProject(null);
          setConsultationOpen(true);
        }}
      />
    </main>
  );
}
