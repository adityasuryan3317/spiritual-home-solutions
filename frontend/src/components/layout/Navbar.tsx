'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, Calendar, Calculator, Menu, X, PhoneCall, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
  onOpenStudioVisit: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation, onOpenStudioVisit }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-[#0A0D14]/95 backdrop-blur-sm text-white py-2 px-4 text-xs font-medium tracking-wide text-center flex items-center justify-center gap-4 transition-all border-b border-[#D4AF37]/20">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
          Flat 5-Year Warranty &bull; 45-Day Move-in Guarantee &bull; Zero Hidden Costs
        </span>
        <span className="hidden md:inline text-white/30">&bull;</span>
        <button 
          onClick={onOpenStudioVisit}
          className="hidden md:inline-flex items-center gap-1 text-[#D4AF37] hover:text-[#E5C07B] hover:underline cursor-pointer font-semibold"
        >
          Visit Experience Center across 8 Cities &rarr;
        </button>
        <span className="hidden lg:inline text-white/30">&bull;</span>
        <a href="tel:18004199999" className="hidden lg:inline-flex items-center gap-1 text-white/90 hover:text-white">
          <PhoneCall className="w-3 h-3 text-[#D4AF37]" /> 1800-419-9999 (Toll Free)
        </a>
      </div>

      {/* Floating Header */}
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ease-out px-4 sm:px-6 lg:px-8 ${
          isScrolled ? 'top-3 md:top-4' : 'top-8 md:top-12'
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <nav className={`rounded-full py-2.5 px-4 sm:px-6 flex items-center justify-between transition-all duration-300 ${
            isScrolled 
              ? 'bg-[#0A0D14]/90 backdrop-blur-xl border border-[#D4AF37]/30 shadow-[0_8px_32px_rgba(0,0,0,0.5)]' 
              : 'bg-[#111622]/50 backdrop-blur-md border border-[#D4AF37]/25 shadow-[0_8px_32px_rgba(0,0,0,0.3)]'
          }`}>
            {/* Brand Logo with Gold Crest motif */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-[#111622] flex items-center justify-center text-[#D4AF37] font-serif-luxury font-bold text-lg shadow-md group-hover:scale-105 transition-transform border border-[#D4AF37]/40">
                <svg className="w-6 h-6 text-[#D4AF37]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12l9-9 9 9" stroke="#D4AF37" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M5 10v10a1 1 0 001 1h12a1 1 0 001-1V10" stroke="#FAF9F6" strokeWidth="1.5" />
                  <path d="M9 21V12h6v9" stroke="#D4AF37" strokeWidth="1.5" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif-luxury font-bold text-white text-base sm:text-lg tracking-tight leading-none drop-shadow-sm">
                  Spiritual Home
                </span>
                <span className="text-[10px] tracking-[0.18em] uppercase font-bold text-[#D4AF37] leading-none mt-0.5">
                  Solutions &bull; Bespoke Interiors
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-7 text-sm font-semibold text-white/90">
              <Link href="/solutions" className="hover:text-[#D4AF37] transition-colors relative group py-1">
                Design
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
              </Link>
              <Link href="/calculator" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 relative group py-1">
                <Calculator className="w-4 h-4 text-[#D4AF37]" />
                <span>Cost Calculator</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
              </Link>
              <Link href="/how-we-serve" className="hover:text-[#D4AF37] transition-colors relative group py-1">
                How We Serve
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
              </Link>
              <Link href="/glimpse" className="hover:text-[#D4AF37] transition-colors relative group py-1">
                Inspiration Gallery
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
              </Link>
              <Link href="/process-45-day" className="hover:text-[#D4AF37] transition-colors relative group py-1">
                45-Day Process
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
              </Link>
              <button
                onClick={onOpenConsultation}
                className="hover:text-[#D4AF37] transition-colors relative group py-1 cursor-pointer font-semibold"
              >
                Contact Us
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
              </button>
            </div>

            {/* Shiny Action Buttons */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={onOpenConsultation}
                className="btn-shiny inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14] hover:from-[#E5C07B] hover:to-[#D4AF37] transition-all shadow-[0_4px_20px_rgba(212,175,55,0.35)] hover:shadow-lg active:scale-95 cursor-pointer pulse-gold"
              >
                <Sparkles className="w-4 h-4 text-[#0A0D14] animate-pulse" />
                <span>Book Free Consultation</span>
              </button>

              {/* Mobile menu trigger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-full hover:bg-white/10 text-white"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
              </button>
            </div>
          </nav>

          {/* Mobile drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-2 glass-panel-dark rounded-3xl p-6 shadow-2xl border border-[#D4AF37]/30 text-white animate-in fade-in slide-in-from-top-4">
              <div className="flex flex-col gap-4 text-base font-medium">
                <Link
                  href="/solutions"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 border-b border-white/10 flex items-center justify-between hover:text-[#D4AF37]"
                >
                  Design <span>&rarr;</span>
                </Link>
                <Link
                  href="/calculator"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 border-b border-white/10 flex items-center justify-between text-[#D4AF37] font-semibold"
                >
                  Instant Cost Calculator <span>&rarr;</span>
                </Link>
                <Link
                  href="/how-we-serve"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 border-b border-white/10 flex items-center justify-between hover:text-[#D4AF37]"
                >
                  How We Serve (5 Steps) <span>&rarr;</span>
                </Link>
                <Link
                  href="/glimpse"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 border-b border-white/10 flex items-center justify-between hover:text-[#D4AF37]"
                >
                  Inspiration Gallery <span>&rarr;</span>
                </Link>
                <Link
                  href="/process-45-day"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 border-b border-white/10 flex items-center justify-between hover:text-[#D4AF37]"
                >
                  45-Day Handover Guarantee <span>&rarr;</span>
                </Link>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenConsultation();
                  }}
                  className="py-2.5 border-b border-white/10 flex items-center justify-between hover:text-[#D4AF37] text-left w-full cursor-pointer"
                >
                  Contact Us <span>&rarr;</span>
                </button>

                <a
                  href="#faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 border-b border-white/10 flex items-center justify-between hover:text-[#D4AF37]"
                >
                  Frequently Asked Questions <span>&rarr;</span>
                </a>

                <div className="pt-3 flex flex-col gap-2.5">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenStudioVisit();
                    }}
                    className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm flex items-center justify-center gap-2 border border-[#D4AF37]/30"
                  >
                    <Calendar className="w-4 h-4 text-[#D4AF37]" />
                    Book Studio Experience Visit
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenConsultation();
                    }}
                    className="btn-shiny w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14] font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Sparkles className="w-4 h-4 text-[#0A0D14]" />
                    Book Free 1-on-1 Consultation
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};
