'use client';

import React, { useState, useMemo } from 'react';
import { Calculator, Sparkles, Check, ArrowRight, ArrowLeft, CheckCircle2, ShieldCheck, RefreshCcw, Home, Info } from 'lucide-react';
import { PROPERTY_TYPES, ROOM_AREAS, LUXURY_TIERS, CITIES } from '@/lib/constants';
import { StateCitySelector } from '@/components/common/StateCitySelector';
import { calculateLocalEstimate, submitEstimateLead } from '@/lib/api';
import { PropertyType, LuxuryTier, RoomArea, EstimateResult } from '@/types';

interface CalculatorSectionProps {
  onOpenConsultation: () => void;
}

export const CalculatorSection: React.FC<CalculatorSectionProps> = ({ onOpenConsultation }) => {
  // Wizard steps: 1 = Property, 2 = Rooms, 3 = Tier & Details
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Form State
  const [propertyType, setPropertyType] = useState<PropertyType>('3 BHK');
  const [selectedAreas, setSelectedAreas] = useState<RoomArea[]>([
    'Living Room',
    'Modular Kitchen',
    'Master Bedroom',
    'Dining Area',
    'Pooja Unit',
  ]);
  const [luxuryTier, setLuxuryTier] = useState<LuxuryTier>('Luxury');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Bangalore');

  // Submission & Result state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<EstimateResult | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Real-time live estimate preview
  const liveEstimate = useMemo(() => {
    return calculateLocalEstimate(propertyType, selectedAreas, luxuryTier);
  }, [propertyType, selectedAreas, luxuryTier]);

  const toggleRoom = (room: RoomArea) => {
    if (selectedAreas.includes(room)) {
      if (selectedAreas.length > 1) {
        setSelectedAreas(selectedAreas.filter((r) => r !== room));
      }
    } else {
      setSelectedAreas([...selectedAreas, room]);
    }
  };

  const handleSelectAllRooms = () => {
    if (selectedAreas.length === ROOM_AREAS.length) {
      setSelectedAreas(['Living Room', 'Modular Kitchen', 'Master Bedroom']);
    } else {
      setSelectedAreas(ROOM_AREAS.map((r) => r.id));
    }
  };

  const handleCalculateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || phone.length < 10) {
      setErrorMessage('Please provide your name and 10-digit mobile number');
      return;
    }
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const res = await submitEstimateLead({
        name,
        phone,
        email,
        city,
        propertyType,
        selectedAreas,
        luxuryTier,
      });

      if (res.success && res.data?.estimate) {
        setResult(res.data.estimate);
      } else {
        setResult(liveEstimate);
      }
    } catch (err) {
      setResult(liveEstimate);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setStep(1);
  };

  return (
    <section id="calculator" className="py-20 sm:py-28 bg-[#0A0D14] relative overflow-hidden">
      {/* Decorative background ambient glows */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#111622]/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#111622] text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-3 shadow-md border border-[#D4AF37]/40">
            <Calculator className="w-4 h-4 text-[#D4AF37]" /> Instant Transparent BOQ Pricing
          </div>
          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Estimate Your <span className="gold-gradient-text italic font-normal">Interior Cost</span> in 60 Seconds
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Select your BHK layout, choose your rooms, and customize your material luxury tier for an instant transparent estimate.
          </p>
        </div>

        {/* Main Calculator Card */}
        <div className="max-w-5xl mx-auto bg-[#111622]/90 rounded-3xl sm:rounded-[2.5rem] shadow-2xl border border-[#D4AF37]/30 overflow-hidden backdrop-blur-md">
          {result ? (
            /* Result Screen */
            <div className="p-8 sm:p-14 text-center animate-in zoom-in-95">
              <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center mx-auto mb-4 border border-[#D4AF37]/40">
                <CheckCircle2 className="w-10 h-10 text-[#D4AF37]" />
              </div>

              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-2 border border-[#D4AF37]/30">
                Estimate Calculated For {propertyType} ({luxuryTier})
              </div>

              <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-white mb-1">
                Estimated Project Cost Range
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] max-w-md mx-auto mb-6">
                Based on {selectedAreas.length} selected areas, {luxuryTier} tier finishes, and German hardware in {city}.
              </p>

              {/* Price Display Card */}
              <div className="max-w-xl mx-auto p-6 sm:p-8 rounded-3xl bg-[#0A0D14] border-2 border-[#D4AF37] shadow-xl mb-8 relative">
                <div className="text-xs uppercase font-extrabold text-[#94A3B8] tracking-widest mb-1">
                  Approximate Budget Range
                </div>
                <div className="font-serif-luxury font-extrabold text-3xl sm:text-5xl tracking-tight gold-gradient-text">
                  {result.formattedMin} – {result.formattedMax}
                </div>
                <div className="text-xs text-[#94A3B8] mt-3 flex items-center justify-center gap-2 font-medium">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37]" /> Inclusive of Design, 3D VR, Materials, Hardware & 45-Day Installation
                </div>
              </div>

              {/* Selected Rooms Summary Tags */}
              <div className="max-w-2xl mx-auto mb-8">
                <div className="text-xs font-bold text-[#94A3B8] uppercase tracking-wider mb-2.5">
                  Included Rooms ({selectedAreas.length})
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {selectedAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3.5 py-1.5 rounded-full bg-[#161B26] text-white text-xs font-bold border border-[#D4AF37]/30"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                <button
                  onClick={onOpenConsultation}
                  className="btn-shiny w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14] font-bold text-sm hover:from-[#E5C07B] hover:to-[#D4AF37] transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#0A0D14]" />
                  <span>Lock In Quote with Free 3D Plan</span>
                </button>

                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/10 text-white font-bold text-sm hover:bg-white/20 transition-all border border-[#D4AF37]/30 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RefreshCcw className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Recalculate</span>
                </button>
              </div>
            </div>
          ) : (
            /* Wizard Steps */
            <div>
              {/* Step Navigation Bar */}
              <div className="grid grid-cols-3 border-b border-white/10 bg-[#0D111A] text-xs sm:text-sm font-bold">
                <button
                  onClick={() => setStep(1)}
                  className={`py-4 sm:py-5 px-3 text-center transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    step === 1
                      ? 'bg-[#111622] text-[#D4AF37] border-b-2 border-[#D4AF37] shadow-xs'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center font-bold ${
                    step === 1 ? 'bg-[#D4AF37] text-[#0A0D14]' : 'bg-white/20 text-white'
                  }`}>1</span>
                  <span className="hidden sm:inline">Property Layout</span>
                  <span className="sm:hidden">Property</span>
                </button>

                <button
                  onClick={() => setStep(2)}
                  className={`py-4 sm:py-5 px-3 text-center transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    step === 2
                      ? 'bg-[#111622] text-[#D4AF37] border-b-2 border-[#D4AF37] shadow-xs'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center font-bold ${
                    step === 2 ? 'bg-[#D4AF37] text-[#0A0D14]' : 'bg-white/20 text-white'
                  }`}>2</span>
                  <span className="hidden sm:inline">Select Rooms ({selectedAreas.length})</span>
                  <span className="sm:hidden">Rooms ({selectedAreas.length})</span>
                </button>

                <button
                  onClick={() => setStep(3)}
                  className={`py-4 sm:py-5 px-3 text-center transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    step === 3
                      ? 'bg-[#111622] text-[#D4AF37] border-b-2 border-[#D4AF37] shadow-xs'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center font-bold ${
                    step === 3 ? 'bg-[#D4AF37] text-[#0A0D14]' : 'bg-white/20 text-white'
                  }`}>3</span>
                  <span className="hidden sm:inline">Finish & Estimate</span>
                  <span className="sm:hidden">Estimate</span>
                </button>
              </div>

              {/* Wizard Step 1: Property Type */}
              {step === 1 && (
                <div className="p-6 sm:p-10 animate-in fade-in">
                  <div className="mb-6">
                    <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl text-white">
                      Step 1: Select your property layout configuration
                    </h3>
                    <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
                      Choose your BHK option to calculate floor space and wood volume parameters.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {PROPERTY_TYPES.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPropertyType(p.id)}
                        className={`p-5 rounded-2xl text-left border-2 transition-all cursor-pointer flex flex-col justify-between ${
                          propertyType === p.id
                            ? 'border-[#D4AF37] bg-[#D4AF37]/15 shadow-md scale-[1.02]'
                            : 'border-white/10 bg-[#161B26] hover:border-[#D4AF37]/40 hover:bg-[#1A202E]'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-serif-luxury font-bold text-xl text-white">{p.label}</span>
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                            propertyType === p.id ? 'bg-[#D4AF37] text-[#0A0D14]' : 'border border-white/30'
                          }`}>
                            {propertyType === p.id && <Check className="w-3.5 h-3.5" />}
                          </div>
                        </div>
                        <p className="text-xs text-[#94A3B8] mb-3 font-medium">{p.desc}</p>
                        <div className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-wider">
                          ~{p.baseAreaSqft} sq.ft Avg Floor Area
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Step 1 Footer */}
                  <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                    <div className="text-xs text-[#94A3B8]">
                      Selected: <strong className="text-white">{propertyType}</strong>
                    </div>
                    <button
                      onClick={() => setStep(2)}
                      className="btn-shiny px-7 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14] font-bold text-sm hover:from-[#E5C07B] hover:to-[#D4AF37] transition-all flex items-center gap-2 shadow-md cursor-pointer"
                    >
                      <span>Next: Select Rooms</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Wizard Step 2: Room Selection */}
              {step === 2 && (
                <div className="p-6 sm:p-10 animate-in fade-in">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
                    <div>
                      <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl text-white">
                        Step 2: Which rooms require modular interior work?
                      </h3>
                      <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
                        Select all the spaces you wish to design for your {propertyType}.
                      </p>
                    </div>
                    <button
                      onClick={handleSelectAllRooms}
                      className="self-start sm:self-auto text-xs font-bold text-[#D4AF37] hover:underline cursor-pointer"
                    >
                      {selectedAreas.length === ROOM_AREAS.length ? 'Deselect Extra Rooms' : 'Select All Rooms'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {ROOM_AREAS.map((room) => {
                      const isSelected = selectedAreas.includes(room.id);
                      return (
                        <button
                          key={room.id}
                          type="button"
                          onClick={() => toggleRoom(room.id)}
                          className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer flex items-start gap-3.5 ${
                            isSelected
                              ? 'border-[#D4AF37] bg-[#D4AF37]/15 shadow-xs'
                              : 'border-white/10 bg-[#161B26] hover:border-[#D4AF37]/40 opacity-85'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-md flex items-center justify-center mt-0.5 flex-shrink-0 ${
                            isSelected ? 'bg-[#D4AF37] text-[#0A0D14]' : 'border border-white/30'
                          }`}>
                            {isSelected && <Check className="w-3.5 h-3.5" />}
                          </div>
                          <div>
                            <div className="font-bold text-sm text-white">{room.label}</div>
                            <div className="text-[11px] text-[#94A3B8] mt-0.5 leading-snug">{room.desc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Step 2 Footer */}
                  <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                    <button
                      onClick={() => setStep(1)}
                      className="px-5 py-2.5 rounded-full text-xs font-bold text-white hover:bg-white/10 transition-colors flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back
                    </button>

                    <div className="flex items-center gap-4">
                      <div className="hidden sm:block text-xs text-[#94A3B8]">
                        <strong>{selectedAreas.length}</strong> rooms selected
                      </div>
                      <button
                        onClick={() => setStep(3)}
                        className="btn-shiny px-7 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14] font-bold text-sm hover:from-[#E5C07B] hover:to-[#D4AF37] transition-all flex items-center gap-2 shadow-md cursor-pointer"
                      >
                        <span>Next: Luxury Tier</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Wizard Step 3: Luxury Tier & Contact Form */}
              {step === 3 && (
                <div className="p-6 sm:p-10 animate-in fade-in">
                  <div className="mb-6">
                    <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl text-white">
                      Step 3: Select your luxury finish & unlock estimate
                    </h3>
                    <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
                      Choose material grade and submit contact details to view instant BOQ price range.
                    </p>
                  </div>

                  {/* Tier Selection Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {LUXURY_TIERS.map((tier) => (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setLuxuryTier(tier.id as LuxuryTier)}
                        className={`p-5 rounded-2xl text-left border-2 transition-all cursor-pointer flex flex-col justify-between relative ${
                          luxuryTier === tier.id
                            ? 'border-[#D4AF37] bg-[#D4AF37]/15 shadow-md scale-[1.02]'
                            : 'border-white/10 bg-[#161B26] hover:border-[#D4AF37]/40'
                        }`}
                      >
                        {tier.popular && (
                          <div className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-[#D4AF37] text-[#0A0D14] text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                            Most Chosen
                          </div>
                        )}
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-serif-luxury font-bold text-lg text-white">{tier.title}</h4>
                            <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                              luxuryTier === tier.id ? 'bg-[#D4AF37] text-[#0A0D14]' : 'border border-white/30'
                            }`}>
                              {luxuryTier === tier.id && <Check className="w-2.5 h-2.5" />}
                            </div>
                          </div>
                          <p className="text-xs text-[#D4AF37] font-bold mb-3">{tier.tagline}</p>
                          <div className="space-y-1.5 mb-4 text-[11px] text-[#94A3B8]">
                            {tier.features.slice(0, 3).map((f, i) => (
                              <div key={i} className="flex items-start gap-1.5">
                                <Check className="w-3 h-3 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                                <span>{f}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="text-[11px] font-bold text-white pt-2 border-t border-white/10">
                          {tier.priceNote}
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Contact form to reveal exact estimate */}
                  <form onSubmit={handleCalculateSubmit} className="p-6 rounded-2xl bg-[#0A0D14] border border-[#D4AF37]/30">
                    <div className="text-xs font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> Where should we send your itemized estimate?
                    </div>

                    {errorMessage && (
                      <div className="mb-4 p-3 rounded-xl bg-rose-950/80 text-rose-300 text-xs font-medium border border-rose-800">
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                      <div>
                        <input
                          type="text"
                          required
                          placeholder="Your Name *"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 text-xs sm:text-sm text-white focus:border-[#D4AF37] outline-none bg-[#161B26] font-medium placeholder:text-[#64748B]"
                        />
                      </div>
                      <div>
                        <input
                          type="tel"
                          required
                          placeholder="Mobile Number *"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 text-xs sm:text-sm text-white focus:border-[#D4AF37] outline-none bg-[#161B26] font-medium placeholder:text-[#64748B]"
                        />
                      </div>
                      <div>
                        <input
                          type="email"
                          placeholder="Email ID (Optional)"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 text-xs sm:text-sm text-white focus:border-[#D4AF37] outline-none bg-[#161B26] font-medium placeholder:text-[#64748B]"
                        />
                      </div>
                      <div>
                        <StateCitySelector
                          selectedCity={city}
                          onChange={(_state, newCity) => setCity(newCity)}
                          compact={true}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                      <div className="text-[11px] text-[#94A3B8] flex items-center gap-1.5 font-medium">
                        <ShieldCheck className="w-4 h-4 text-[#D4AF37]" /> 100% Privacy guaranteed. Zero spam calls.
                      </div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-shiny w-full sm:w-auto px-8 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14] font-bold text-sm hover:from-[#E5C07B] hover:to-[#D4AF37] transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        {isSubmitting ? 'Calculating BOQ...' : 'View Instant Estimate →'}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
