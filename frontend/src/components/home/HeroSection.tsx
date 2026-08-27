'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Calculator, ShieldCheck, ArrowRight, Star, Award, CheckCircle2, Play, Pause, Video } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

interface HeroSectionProps {
  onOpenConsultation: () => void;
  onOpenStudioVisit: () => void;
}

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85',
    title: 'Sanctuaries of Modern Elegance',
    subtitle: 'Where bespoke Italian modular craftsmanship meets sacred harmonious architecture.',
    tag: 'Bespoke Luxury Interiors',
  },
  {
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=2000&q=85',
    title: 'German Precision Modular Kitchens',
    subtitle: 'Blum motion hardware, 100% marine-grade core, and anti-fingerprint PU acrylic surfaces.',
    tag: 'German Engineering',
  },
  {
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=85',
    title: 'Master Suites & Walk-In Closets',
    subtitle: 'Floor-to-ceiling tinted glass profiles, sensor LED illumination, and acoustic comfort.',
    tag: 'Architectural Craftsmanship',
  }
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenConsultation, onOpenStudioVisit }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { theme } = useTheme();
  const isCream = theme === 'cream';

  // Toggle video playback
  const toggleVideoPlayback = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
        setIsVideoPlaying(false);
      } else {
        videoRef.current.play();
        setIsVideoPlaying(true);
      }
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={`relative min-h-[94vh] flex items-center justify-center pt-28 pb-16 overflow-hidden transition-colors duration-500 ${
      isCream ? 'bg-[#FFF0D1] text-[#664343]' : 'bg-[#0A0D14] text-white'
    }`}>
      {/* 1. Cinematic Background Video (Auto-looping, trimmed at 30.5s before branding) */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        onTimeUpdate={(e) => {
          // Precise trimming: loop back to start before the ending branding pop-up (at 30.8s+)
          if (e.currentTarget.currentTime >= 30.5) {
            e.currentTarget.currentTime = 0;
          }
        }}
        className="absolute inset-0 w-full h-full object-cover scale-105 pointer-events-none transition-opacity duration-1000 opacity-70"
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Fallback & Layered Background Slides */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out pointer-events-none ${
            currentSlide === idx ? 'opacity-20 scale-100' : 'opacity-0 scale-105'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* 2. Theme-Responsive Ambient Lighting & Gradient Overlays */}
      {isCream ? (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-[#FFF0D1] via-[#FFF0D1]/80 to-[#FFF0D1]/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFF0D1]/85 via-transparent to-[#FFF0D1]/85" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#795757]/15 rounded-full blur-[140px] pointer-events-none" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-[#0A0D14]/75 to-[#0A0D14]/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0D14]/90 via-transparent to-[#0A0D14]/90" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#D4AF37]/10 rounded-full blur-[140px] pointer-events-none" />
        </>
      )}

      {/* Video Motion Control in Bottom-Right */}
      <button
        type="button"
        onClick={toggleVideoPlayback}
        title={isVideoPlaying ? 'Pause Background Video' : 'Play Background Video'}
        className={`absolute bottom-6 right-6 z-20 p-2.5 rounded-full backdrop-blur-md transition-all shadow-md cursor-pointer flex items-center gap-1.5 text-xs font-semibold ${
          isCream
            ? 'bg-[#FAF3E0]/80 hover:bg-[#F5E5C9] text-[#664343] border border-[#795757]/30'
            : 'bg-[#111622]/80 hover:bg-[#1A2234] text-[#D4AF37] border border-[#D4AF37]/40'
        }`}
      >
        {isVideoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        <span className="hidden sm:inline">{isVideoPlaying ? 'Cinematic Video' : 'Paused'}</span>
      </button>

      {/* Content Container */}
      <div className={`relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 transition-colors duration-500 ${
        isCream ? 'text-[#664343]' : 'text-white'
      }`}>
        {/* Floating Top Tag Badge */}
        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full backdrop-blur-md text-xs font-bold uppercase tracking-widest mb-6 animate-float shadow-sm ${
          isCream
            ? 'bg-[#FAF3E0]/90 border border-[#795757]/40 text-[#664343]'
            : 'bg-[#111622]/80 border border-[#D4AF37]/40 text-[#D4AF37] shadow-[0_4px_20px_rgba(212,175,55,0.15)]'
        }`}>
          <Sparkles className={`w-4 h-4 animate-pulse ${isCream ? 'text-[#795757]' : 'text-[#D4AF37]'}`} />
          <span>{HERO_SLIDES[currentSlide].tag}</span>
        </div>

        {/* Hero Title with Gold/Mocha Gradient Reveal */}
        <h1 className={`font-serif-luxury font-bold text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight max-w-4xl mx-auto drop-shadow-sm ${
          isCream ? 'text-[#664343]' : 'text-white'
        }`}>
          Crafting <span className="gold-gradient-text italic font-normal">Sacred Sanctuaries</span> & Timeless Homes
        </h1>

        {/* Hero Subtitle */}
        <p className={`mt-5 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-light ${
          isCream ? 'text-[#795757]' : 'text-[#E5E7EB]'
        }`}>
          {HERO_SLIDES[currentSlide].subtitle}
        </p>

        {/* Dual Shiny Primary CTAs */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-md mx-auto">
          <a
            href="#calculator"
            className={`btn-shiny w-full sm:w-auto px-8 py-4 rounded-full font-bold text-sm transition-all shadow-md hover:shadow-xl active:scale-95 flex items-center justify-center gap-2.5 group cursor-pointer ${
              isCream
                ? 'bg-gradient-to-r from-[#795757] via-[#916B6B] to-[#664343] text-[#FFF0D1] hover:brightness-110'
                : 'bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] hover:from-[#E5C07B] hover:to-[#D4AF37] text-[#0A0D14] shadow-[0_8px_30px_rgba(212,175,55,0.4)]'
            }`}
          >
            <Calculator className={`w-4 h-4 ${isCream ? 'text-[#FFF0D1]' : 'text-[#0A0D14]'}`} />
            <span>Calculate Interior Cost</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <button
            onClick={onOpenConsultation}
            className={`w-full sm:w-auto px-8 py-4 rounded-full font-bold text-sm transition-all backdrop-blur-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-md ${
              isCream
                ? 'bg-[#FAF3E0]/90 hover:bg-[#F5E5C9] text-[#664343] border border-[#795757]/40 hover:border-[#664343]'
                : 'bg-white/10 hover:bg-white/20 text-white border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]'
            }`}
          >
            <Sparkles className={`w-4 h-4 ${isCream ? 'text-[#795757]' : 'text-[#D4AF37]'}`} />
            <span>Book Free Consultation</span>
          </button>
        </div>

        {/* Trust Badges Strip (45D, 5Y, 4.9*, 0%) */}
        <div className={`mt-12 pt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left border-t ${
          isCream ? 'border-[#795757]/20' : 'border-[#D4AF37]/20'
        }`}>
          <div className={`flex items-center gap-3 p-3.5 rounded-2xl backdrop-blur-sm border transition-colors ${
            isCream
              ? 'bg-[#FAF3E0]/80 border-[#795757]/30 hover:border-[#664343]'
              : 'bg-[#111622]/60 border-white/10 hover:border-[#D4AF37]/40'
          }`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-extrabold text-xs shadow-md ${
              isCream
                ? 'bg-gradient-to-br from-[#795757] to-[#664343] text-[#FFF0D1]'
                : 'bg-gradient-to-br from-[#D4AF37] to-[#AA820A] text-[#0A0D14]'
            }`}>
              45D
            </div>
            <div>
              <div className={`text-xs font-bold ${isCream ? 'text-[#664343]' : 'text-white'}`}>45-Day Handover</div>
              <div className={`text-[10px] ${isCream ? 'text-[#795757]' : 'text-[#9CA3AF]'}`}>Move-in guarantee</div>
            </div>
          </div>

          <div className={`flex items-center gap-3 p-3.5 rounded-2xl backdrop-blur-sm border transition-colors ${
            isCream
              ? 'bg-[#FAF3E0]/80 border-[#795757]/30 hover:border-[#664343]'
              : 'bg-[#111622]/60 border-white/10 hover:border-[#D4AF37]/40'
          }`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md ${
              isCream
                ? 'bg-gradient-to-br from-[#795757] to-[#664343] text-[#FFF0D1]'
                : 'bg-gradient-to-br from-[#D4AF37] to-[#AA820A] text-[#0A0D14]'
            }`}>
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className={`text-xs font-bold ${isCream ? 'text-[#664343]' : 'text-white'}`}>5-Year Warranty</div>
              <div className={`text-[10px] ${isCream ? 'text-[#795757]' : 'text-[#9CA3AF]'}`}>100% Flat protection</div>
            </div>
          </div>

          <div className={`flex items-center gap-3 p-3.5 rounded-2xl backdrop-blur-sm border transition-colors ${
            isCream
              ? 'bg-[#FAF3E0]/80 border-[#795757]/30 hover:border-[#664343]'
              : 'bg-[#111622]/60 border-white/10 hover:border-[#D4AF37]/40'
          }`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md ${
              isCream
                ? 'bg-gradient-to-br from-[#795757] to-[#664343] text-[#FFF0D1]'
                : 'bg-gradient-to-br from-[#D4AF37] to-[#AA820A] text-[#0A0D14]'
            }`}>
              <Star className={`w-5 h-5 ${isCream ? 'fill-[#FFF0D1] text-[#FFF0D1]' : 'fill-[#0A0D14] text-[#0A0D14]'}`} />
            </div>
            <div>
              <div className={`text-xs font-bold ${isCream ? 'text-[#664343]' : 'text-white'}`}>4.9 / 5 Rating</div>
              <div className={`text-[10px] ${isCream ? 'text-[#795757]' : 'text-[#9CA3AF]'}`}>2,000+ Happy families</div>
            </div>
          </div>

          <div className={`flex items-center gap-3 p-3.5 rounded-2xl backdrop-blur-sm border transition-colors ${
            isCream
              ? 'bg-[#FAF3E0]/80 border-[#795757]/30 hover:border-[#664343]'
              : 'bg-[#111622]/60 border-white/10 hover:border-[#D4AF37]/40'
          }`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-extrabold text-xs shadow-md ${
              isCream
                ? 'bg-gradient-to-br from-[#795757] to-[#664343] text-[#FFF0D1]'
                : 'bg-gradient-to-br from-[#D4AF37] to-[#AA820A] text-[#0A0D14]'
            }`}>
              0%
            </div>
            <div>
              <div className={`text-xs font-bold ${isCream ? 'text-[#664343]' : 'text-white'}`}>Zero Hidden Costs</div>
              <div className={`text-[10px] ${isCream ? 'text-[#795757]' : 'text-[#9CA3AF]'}`}>Fixed transparent BOQ</div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                currentSlide === i
                  ? isCream ? 'w-10 bg-[#664343]' : 'w-10 bg-[#D4AF37]'
                  : isCream ? 'w-2 bg-[#795757]/30 hover:bg-[#795757]/50' : 'w-2 bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
