'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Eye, Star, MapPin, ArrowUpRight, Clock } from 'lucide-react';
import { SAMPLE_PROJECTS } from '@/lib/constants';
import { fetchProjects } from '@/lib/api';
import { ProjectCaseStudy } from '@/types';

interface GlimpseSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const CATEGORIES = [
  'All',
  'Living Room',
  'Modular Kitchen',
  'Master Bedroom',
  'Kids Bedroom',
  'Guest Bedroom',
  'Dining Space',
  'Home Office / Study',
  'Space-Saving Wardrobes',
  'Mandir / Pooja Room',
  'Balcony & Terrace',
  'Foyer & Entryway',
  'Luxury Bathrooms',
  'Full Home',
  'Villa'
];

export const GlimpseSection: React.FC<GlimpseSectionProps> = ({ onSelectProject }) => {
  const [activeTab, setActiveTab] = useState('All');
  const [projects, setProjects] = useState<ProjectCaseStudy[]>(SAMPLE_PROJECTS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const data = await fetchProjects(activeTab);
      setProjects(data);
      setLoading(false);
    }
    load();
  }, [activeTab]);

  const filtered = activeTab === 'All'
    ? projects
    : projects.filter((p) => p.category.toLowerCase().includes(activeTab.toLowerCase()) || activeTab.toLowerCase().includes(p.category.toLowerCase()));

  return (
    <section id="glimpse" className="py-20 sm:py-28 bg-[#0A0D14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-3 border border-[#D4AF37]/30">
              <Eye className="w-4 h-4 text-[#D4AF37]" /> Get a Free Glimpse
            </div>
            <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
              Real Homes, <span className="gold-gradient-text italic font-normal">Photorealistic Renders</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              Explore our completed bespoke projects across Bangalore, Mumbai, Pune, Delhi NCR & Hyderabad.
            </p>
          </div>

          {/* Category Switcher Tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14] shadow-[0_4px_20px_rgba(212,175,55,0.35)] border border-[#D4AF37]'
                    : 'bg-[#111622] text-white border border-white/10 hover:border-[#D4AF37]/40 hover:bg-[#161B26]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj) => (
            <div
              key={proj._id}
              onClick={() => onSelectProject(proj)}
              className="group bg-[#111622]/90 rounded-3xl overflow-hidden shadow-md hover:shadow-[0_12px_36px_rgba(212,175,55,0.2)] transition-all duration-500 border border-white/10 hover:border-[#D4AF37]/70 flex flex-col cursor-pointer glow-on-hover"
            >
              {/* Image Preview */}
              <div className="relative h-64 w-full bg-neutral-900 overflow-hidden">
                <img
                  src={proj.thumbnail || proj.images[0]}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111622] via-transparent to-black/30" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#0A0D14]/90 backdrop-blur-md text-[11px] font-extrabold text-[#D4AF37] shadow-sm border border-[#D4AF37]/40">
                    {proj.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#D4AF37] text-[#0A0D14] text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
                    {proj.style}
                  </span>
                </div>

                {/* Hover overlay icon */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0A0D14]/90 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md border border-[#D4AF37]/40">
                  <ArrowUpRight className="w-5 h-5 text-[#D4AF37]" />
                </div>

                {/* Bottom Title on Image */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-xs text-[#D4AF37] font-bold flex items-center gap-1 mb-0.5">
                    <MapPin className="w-3.5 h-3.5" /> {proj.city} &bull; {proj.bhk}
                  </div>
                  <h3 className="font-serif-luxury font-bold text-xl text-white">
                    {proj.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <p className="text-xs text-[#94A3B8] line-clamp-2 leading-relaxed mb-4 font-normal">
                  {proj.description}
                </p>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="font-extrabold text-white">{proj.costRange}</span>
                  <span className="text-[#94A3B8] font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#D4AF37]" /> {proj.handoverDays} Days Handover
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
