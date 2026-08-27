'use client';

import React, { useState } from 'react';
import { X, MapPin, Calendar, Clock, CheckCircle2, Phone, ShieldCheck, Sparkles } from 'lucide-react';
import { STUDIO_LOCATIONS, CITIES } from '@/lib/constants';
import { submitStudioVisitLead } from '@/lib/api';

interface StudioVisitModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCity?: string;
}

export const StudioVisitModal: React.FC<StudioVisitModalProps> = ({ isOpen, onClose, selectedCity = 'Bangalore' }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: selectedCity,
    studioLocation: STUDIO_LOCATIONS[0].name,
    preferredDate: '',
    preferredTimeSlot: 'Morning (11am - 1pm)',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const currentStudio = STUDIO_LOCATIONS.find((s) => s.city.toLowerCase() === formData.city.toLowerCase()) || STUDIO_LOCATIONS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMessage('Please enter your name and phone number');
      return;
    }
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await submitStudioVisitLead({
        ...formData,
        studioLocation: currentStudio.name,
      });
      if (res.success) {
        setIsSubmitted(true);
      } else {
        setErrorMessage(res.error || 'Booking failed. Please try again.');
      }
    } catch (err) {
      setErrorMessage('Failed to connect to server. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-[#111622] rounded-3xl shadow-2xl overflow-hidden border border-[#D4AF37]/30 animate-in zoom-in-95">
        {/* Top banner */}
        <div className="bg-[#0A0D14] text-white p-6 sm:p-8 relative border-b border-[#D4AF37]/30">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-2 border border-[#D4AF37]/30">
            <Sparkles className="w-3.5 h-3.5" /> VIP Studio Walkthrough
          </div>
          <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-white">
            Experience Centre VIP Pass
          </h3>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 font-light">
            Touch German finishes, test kitchen mechanisms & walk through full-scale luxury mockups.
          </p>
        </div>

        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
          {isSubmitted ? (
            <div className="py-8 text-center">
              <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center mx-auto mb-4 animate-in zoom-in border border-[#D4AF37]/40">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-serif-luxury font-bold text-2xl text-white">
                Studio VIP Pass Reserved!
              </h4>
              <p className="text-sm text-[#94A3B8] mt-2 max-w-md mx-auto">
                We look forward to hosting you at our <strong>{currentStudio.name}</strong> ({currentStudio.city}).
                An SMS with location GPS & complimentary valet parking details has been sent to <strong>{formData.phone}</strong>.
              </p>
              <div className="mt-6 p-4 rounded-2xl bg-[#0A0D14] border border-[#D4AF37]/30 text-xs text-white text-left max-w-md mx-auto space-y-1.5">
                <div className="font-semibold flex items-center gap-1.5 text-[#D4AF37]">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" /> {currentStudio.address}
                </div>
                <div className="text-[#94A3B8] flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" /> {currentStudio.phone} • {currentStudio.timings}
                </div>
              </div>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="btn-shiny mt-6 px-8 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14] font-bold text-sm hover:from-[#E5C07B] hover:to-[#D4AF37] transition-all shadow-md"
              >
                Close Pass
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMessage && (
                <div className="p-3 rounded-xl bg-rose-950/80 text-rose-300 text-xs font-medium border border-rose-800">
                  {errorMessage}
                </div>
              )}

              {/* City & Studio Selector */}
              <div>
                <label className="block text-xs font-bold text-[#FAF8F5] mb-1.5">
                  Select Experience Studio City
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {CITIES.slice(0, 4).map((city) => (
                    <button
                      type="button"
                      key={city}
                      onClick={() => setFormData({ ...formData, city })}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all text-center cursor-pointer ${
                        formData.city === city
                          ? 'bg-[#D4AF37] text-[#0A0D14] border-[#D4AF37] shadow-sm'
                          : 'bg-[#161B26] text-white border-white/10 hover:border-[#D4AF37]/40'
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active studio info card */}
              <div className="p-4 rounded-2xl bg-[#0A0D14] border border-[#D4AF37]/30 text-xs text-white space-y-1">
                <div className="font-semibold text-sm flex items-center gap-1.5 text-[#D4AF37]">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" /> {currentStudio.name}
                </div>
                <div className="text-[#94A3B8]">{currentStudio.address}</div>
                <div className="text-[#94A3B8] text-[11px] pt-1">
                  📞 {currentStudio.phone} • ⏰ {currentStudio.timings}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#FAF8F5] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-white/20 text-sm text-white focus:border-[#D4AF37] outline-none font-medium bg-[#161B26] placeholder:text-[#64748B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#FAF8F5] mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                    className="w-full px-4 py-2.5 rounded-xl border border-white/20 text-sm text-white focus:border-[#D4AF37] outline-none font-medium bg-[#161B26] placeholder:text-[#64748B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#FAF8F5] mb-1">
                    Preferred Visit Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-white/20 text-sm text-white focus:border-[#D4AF37] outline-none bg-[#161B26] font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#FAF8F5] mb-1">
                    Preferred Time Slot
                  </label>
                  <select
                    value={formData.preferredTimeSlot}
                    onChange={(e) => setFormData({ ...formData, preferredTimeSlot: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-white/20 text-sm text-white focus:border-[#D4AF37] outline-none bg-[#161B26] font-medium"
                  >
                    <option value="Morning (11am - 1pm)" className="bg-[#161B26] text-white">Morning (11am - 1pm)</option>
                    <option value="Afternoon (2pm - 4pm)" className="bg-[#161B26] text-white">Afternoon (2pm - 4pm)</option>
                    <option value="Evening (5pm - 7:30pm)" className="bg-[#161B26] text-white">Evening (5pm - 7:30pm)</option>
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-shiny w-full py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14] font-bold text-sm hover:from-[#E5C07B] hover:to-[#D4AF37] transition-all shadow-md active:scale-98 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? 'Confirming Studio Pass...' : 'Confirm Studio Visit & Get Valet Pass →'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
