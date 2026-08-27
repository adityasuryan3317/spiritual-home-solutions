'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingCTA } from '@/components/layout/FloatingCTA';
import { HeroSection } from '@/components/home/HeroSection';
import { MarqueeSection } from '@/components/home/MarqueeSection';
import { OfferingsSection } from '@/components/home/OfferingsSection';
import { CalculatorSection } from '@/components/home/CalculatorSection';
import { HowWeServeSection } from '@/components/home/HowWeServeSection';
import { MilestoneSection } from '@/components/home/MilestoneSection';
import { SolutionsSection } from '@/components/home/SolutionsSection';
import { GlimpseSection } from '@/components/home/GlimpseSection';
import { ReviewsSection } from '@/components/home/ReviewsSection';
import { PartnersSection } from '@/components/home/PartnersSection';
import { FAQSection } from '@/components/home/FAQSection';
import { ConsultationModal } from '@/components/modals/ConsultationModal';
import { StudioVisitModal } from '@/components/modals/StudioVisitModal';
import { ProjectDetailModal } from '@/components/modals/ProjectDetailModal';
import { ProjectCaseStudy } from '@/types';

export default function HomePage() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [studioVisitOpen, setStudioVisitOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  return (
    <main className="min-h-screen bg-[#0A0D14] text-[#FAF8F5]">
      {/* Floating Navbar */}
      <Navbar
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenStudioVisit={() => setStudioVisitOpen(true)}
      />

      {/* 1. Hero Banner with Carousel & Dual Action CTAs */}
      <HeroSection
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenStudioVisit={() => setStudioVisitOpen(true)}
      />

      {/* 2. Infinite Continuous Moving Marquee */}
      <MarqueeSection />

      {/* 3. Core Product Offerings (Livspace) */}
      <OfferingsSection
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* 4. Interactive 3-Step Interior Cost Calculator (HomeLane/Livspace) */}
      <CalculatorSection
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* 5. How We Serve You 5-Step Customer Journey (HomeLane) */}
      <HowWeServeSection
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* 6. Design to Move-in Milestone Roadmap & Payment Stages (HomeLane) */}
      <MilestoneSection />

      {/* 7. End-to-End Solutions with Clickable Category Showcases (HomeLane) */}
      <SolutionsSection
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* 8. "Get a Free Glimpse" Filterable Inspiration Gallery (Livspace) */}
      <GlimpseSection
        onSelectProject={(p) => setSelectedProject(p)}
      />

      {/* 9. Editorial Quotes & Verified Customer Reviews (Livspace/Bonito) */}
      <ReviewsSection />

      {/* 10. Trusted Brand & Material Partners (HomeLane) */}
      <PartnersSection />

      {/* 11. FAQ Section */}
      <FAQSection
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* Footer */}
      <Footer
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenStudioVisit={() => setStudioVisitOpen(true)}
      />

      {/* Bonito-style Floating Expandable Consultation Pill */}
      <FloatingCTA
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenStudioVisit={() => setStudioVisitOpen(true)}
      />

      {/* Interactive Modals */}
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />

      <StudioVisitModal
        isOpen={studioVisitOpen}
        onClose={() => setStudioVisitOpen(false)}
      />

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
