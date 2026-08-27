'use client';

import React, { useState } from 'react';
import { X, CheckCircle, Clock, MapPin, Sparkles, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { ProjectCaseStudy } from '@/types';

interface ProjectDetailModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onBookConsultation: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onBookConsultation,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!project) return null;

  const images = project.images && project.images.length > 0 ? project.images : [project.thumbnail];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-4xl bg-[#111622] rounded-3xl shadow-2xl overflow-hidden border border-[#D4AF37]/30 max-h-[90vh] flex flex-col animate-in zoom-in-95">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center transition-colors cursor-pointer border border-white/20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Container */}
        <div className="overflow-y-auto flex-1">
          {/* Main Hero Gallery */}
          <div className="relative h-72 sm:h-96 w-full bg-neutral-950">
            <img
              src={images[activeImageIndex]}
              alt={project.title}
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111622] via-transparent to-black/40" />

            {/* Carousel navigation */}
            {images.length > 1 && (
              <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex items-center justify-between pointer-events-none">
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                  className="pointer-events-auto w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors border border-white/20"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                  className="pointer-events-auto w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors border border-white/20"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Bottom Title on Image */}
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-[#D4AF37] text-[#0A0D14] text-xs font-bold uppercase tracking-wider">
                  {project.style}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">
                  {project.bhk}
                </span>
                <span className="flex items-center gap-1 text-xs text-[#D4AF37]">
                  <Star className="w-3.5 h-3.5 fill-[#D4AF37]" /> {project.rating} Star Review
                </span>
              </div>
              <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-white">
                {project.title}
              </h3>
            </div>
          </div>

          {/* Image Thumbnails Strip */}
          {images.length > 1 && (
            <div className="flex gap-2 p-4 bg-[#0A0D14] overflow-x-auto border-b border-white/10">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-14 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                    activeImageIndex === idx ? 'border-[#D4AF37] scale-105 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Details & Specs */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-[#0A0D14] border border-[#D4AF37]/30">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#94A3B8] font-bold">Location</div>
                <div className="text-sm font-bold text-white flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" /> {project.city}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#94A3B8] font-bold">Cost Range</div>
                <div className="text-sm font-bold text-white mt-0.5">{project.costRange}</div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#94A3B8] font-bold">Delivery Time</div>
                <div className="text-sm font-bold text-white flex items-center gap-1 mt-0.5">
                  <Clock className="w-3.5 h-3.5 text-[#D4AF37]" /> {project.handoverDays} Days Handover
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#94A3B8] font-bold">Floor Area</div>
                <div className="text-sm font-bold text-white mt-0.5">{project.areaSqft || 1650} sq.ft</div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h4 className="font-serif-luxury font-bold text-lg text-white mb-2">Design Concept & Architecture</h4>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Key Architectural Highlights */}
            {project.highlights && project.highlights.length > 0 && (
              <div>
                <h4 className="font-serif-luxury font-bold text-lg text-white mb-3">Key Highlights</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#E2E8F0]">
                      <CheckCircle className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer CTA */}
        <div className="p-4 sm:p-6 bg-[#0A0D14] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#94A3B8]">
            Love this aesthetic? We can customize this exact style for your floorplan.
          </div>
          <button
            onClick={() => {
              onClose();
              onBookConsultation();
            }}
            className="btn-shiny w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14] font-bold text-xs sm:text-sm hover:from-[#E5C07B] hover:to-[#D4AF37] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#0A0D14]" /> Get Similar Design For My Home
          </button>
        </div>
      </div>
    </div>
  );
};
