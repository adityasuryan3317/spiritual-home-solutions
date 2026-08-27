'use client';

import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, Phone, Calendar, Clock, ShieldCheck } from 'lucide-react';
import { StateCitySelector } from '@/components/common/StateCitySelector';
import { CITIES, PROPERTY_TYPES, LUXURY_TIERS } from '@/lib/constants';
import { submitConsultationLead } from '@/lib/api';
import { PropertyType, LuxuryTier } from '@/types';
import { useTheme } from '@/context/ThemeContext';

const UPCOMING_DATES = [
  'Tomorrow (Sat, 23 Aug)',
  'Sun, 24 Aug',
  'Mon, 25 Aug',
  'Tue, 26 Aug',
  'Wed, 27 Aug',
  'Thu, 28 Aug',
  'Fri, 29 Aug',
  'Sat, 30 Aug',
  'Sun, 31 Aug',
  'Mon, 01 Sep',
  'Tue, 02 Sep',
  'Wed, 03 Sep',
  'Thu, 04 Sep',
  'Fri, 05 Sep',
];

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const { theme } = useTheme();
  const isCream = theme === 'cream';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Bangalore',
    propertyType: '3 BHK' as PropertyType,
    luxuryTier: 'Luxury' as LuxuryTier,
    preferredDate: 'Tomorrow (Sat, 23 Aug)',
    preferredTimeSlot: 'Evening (5pm - 8pm)',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMessage('Please enter your name and valid phone number');
      return;
    }
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await submitConsultationLead(formData);
      if (res.success) {
        setIsSubmitted(true);
      } else {
        setErrorMessage(res.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setErrorMessage('Failed to connect to server. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className={`relative w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden border animate-in zoom-in-95 transition-colors duration-300 ${
        isCream
          ? 'bg-[#FFF0D1] border-[#795757]/30 text-[#664343]'
          : 'bg-[#111622] border-[#D4AF37]/30 text-white'
      }`}>
        {/* Header decoration */}
        <div className={`p-6 sm:p-8 relative border-b transition-colors duration-300 ${
          isCream
            ? 'bg-[#FAF3E0] border-[#795757]/20 text-[#664343]'
            : 'bg-[#0A0D14] border-[#D4AF37]/30 text-white'
        }`}>
          <button
            onClick={onClose}
            className={`absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              isCream ? 'bg-[#795757]/10 hover:bg-[#795757]/20 text-[#664343]' : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
          <div className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 border ${
            isCream
              ? 'bg-[#795757]/15 text-[#664343] border-[#795757]/30'
              : 'bg-[#D4AF37]/15 text-[#D4AF37] border-[#D4AF37]/30'
          }`}>
            <Sparkles className={`w-3.5 h-3.5 ${isCream ? 'text-[#795757]' : 'text-[#D4AF37]'}`} /> Free 1-on-1 Designer Session
          </div>
          <h3 className={`font-serif-luxury font-bold text-2xl sm:text-3xl ${
            isCream ? 'text-[#664343]' : 'text-white'
          }`}>
            Book Your Design Consultation
          </h3>
          <p className={`text-xs sm:text-sm mt-1 font-light ${
            isCream ? 'text-[#795757]' : 'text-[#94A3B8]'
          }`}>
            Get personalized 3D layouts, space planning & itemized estimates from a senior architect.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
          {isSubmitted ? (
            <div className="py-8 text-center">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 animate-in zoom-in border ${
                isCream ? 'bg-[#795757]/15 text-[#795757] border-[#795757]/30' : 'bg-[#D4AF37]/20 text-[#D4AF37] border-[#D4AF37]/40'
              }`}>
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className={`font-serif-luxury font-bold text-2xl ${
                isCream ? 'text-[#664343]' : 'text-white'
              }`}>
                Consultation Confirmed!
              </h4>
              <p className={`text-sm mt-2 max-w-sm mx-auto ${
                isCream ? 'text-[#795757]' : 'text-[#94A3B8]'
              }`}>
                Thank you, <strong>{formData.name}</strong>. Our senior interior architect for <strong>{formData.city}</strong> will contact you at <strong>{formData.phone}</strong> within 2 business hours.
              </p>
              <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-[#94A3B8]">
                <ShieldCheck className={`w-4 h-4 ${isCream ? 'text-[#795757]' : 'text-[#D4AF37]'}`} /> 100% Confidential &bull; Zero spam guarantee
              </div>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className={`btn-shiny mt-6 px-8 py-3 rounded-full font-bold text-sm transition-all shadow-md ${
                  isCream
                    ? 'bg-gradient-to-r from-[#795757] via-[#916B6B] to-[#664343] text-[#FFF0D1]'
                    : 'bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14]'
                }`}
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMessage && (
                <div className="p-3 rounded-xl bg-rose-950/80 text-rose-300 text-xs font-medium border border-rose-800">
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-bold mb-1.5 ${isCream ? 'text-[#664343]' : 'text-[#FAF8F5]'}`}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikram Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm font-medium outline-none transition-colors ${
                      isCream
                        ? 'bg-[#FAF3E0] border-[#795757]/30 text-[#664343] focus:border-[#664343] placeholder:text-[#916B6B]'
                        : 'bg-[#161B26] border-white/20 text-white focus:border-[#D4AF37] placeholder:text-[#64748B]'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-bold mb-1.5 ${isCream ? 'text-[#664343]' : 'text-[#FAF8F5]'}`}>
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm font-medium outline-none transition-colors ${
                      isCream
                        ? 'bg-[#FAF3E0] border-[#795757]/30 text-[#664343] focus:border-[#664343] placeholder:text-[#916B6B]'
                        : 'bg-[#161B26] border-white/20 text-white focus:border-[#D4AF37] placeholder:text-[#64748B]'
                    }`}
                  />
                </div>
              </div>

              {/* State & City Hierarchical Selector */}
              <StateCitySelector
                selectedCity={formData.city}
                onChange={(_state, city) => setFormData({ ...formData, city })}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-bold mb-1.5 ${isCream ? 'text-[#664343]' : 'text-[#FAF8F5]'}`}>
                    Email ID (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="name@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm font-medium outline-none transition-colors ${
                      isCream
                        ? 'bg-[#FAF3E0] border-[#795757]/30 text-[#664343] focus:border-[#664343] placeholder:text-[#916B6B]'
                        : 'bg-[#161B26] border-white/20 text-white focus:border-[#D4AF37] placeholder:text-[#64748B]'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-bold mb-1.5 ${isCream ? 'text-[#664343]' : 'text-[#FAF8F5]'}`}>
                    Property Configuration
                  </label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value as PropertyType })}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm font-medium outline-none cursor-pointer transition-colors ${
                      isCream
                        ? 'bg-[#FAF3E0] border-[#795757]/30 text-[#664343] focus:border-[#664343]'
                        : 'bg-[#161B26] border-white/20 text-white focus:border-[#D4AF37]'
                    }`}
                  >
                    {PROPERTY_TYPES.map((p) => (
                      <option key={p.id} value={p.id} className={isCream ? 'bg-[#FAF3E0] text-[#664343]' : 'bg-[#161B26] text-white'}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-bold mb-1.5 ${isCream ? 'text-[#664343]' : 'text-[#FAF8F5]'}`}>
                    Preferred Luxury Tier
                  </label>
                  <select
                    value={formData.luxuryTier}
                    onChange={(e) => setFormData({ ...formData, luxuryTier: e.target.value as LuxuryTier })}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm font-medium outline-none cursor-pointer transition-colors ${
                      isCream
                        ? 'bg-[#FAF3E0] border-[#795757]/30 text-[#664343] focus:border-[#664343]'
                        : 'bg-[#161B26] border-white/20 text-white focus:border-[#D4AF37]'
                    }`}
                  >
                    {LUXURY_TIERS.map((tier) => (
                      <option key={tier.id} value={tier.id} className={isCream ? 'bg-[#FAF3E0] text-[#664343]' : 'bg-[#161B26] text-white'}>
                        {tier.title} ({tier.tagline})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={`block text-xs font-bold mb-1.5 ${isCream ? 'text-[#664343]' : 'text-[#FAF8F5]'}`}>
                    Preferred Date & Time Slot
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className={`w-full px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-medium outline-none cursor-pointer transition-colors ${
                        isCream
                          ? 'bg-[#FAF3E0] border-[#795757]/30 text-[#664343] focus:border-[#664343]'
                          : 'bg-[#161B26] border-white/20 text-white focus:border-[#D4AF37]'
                      }`}
                    >
                      {UPCOMING_DATES.map((d) => (
                        <option key={d} value={d} className={isCream ? 'bg-[#FAF3E0] text-[#664343]' : 'bg-[#161B26] text-white'}>
                          {d}
                        </option>
                      ))}
                    </select>

                    <select
                      value={formData.preferredTimeSlot}
                      onChange={(e) => setFormData({ ...formData, preferredTimeSlot: e.target.value })}
                      className={`w-full px-2.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium outline-none cursor-pointer transition-colors ${
                        isCream
                          ? 'bg-[#FAF3E0] border-[#795757]/30 text-[#664343] focus:border-[#664343]'
                          : 'bg-[#161B26] border-white/20 text-white focus:border-[#D4AF37]'
                      }`}
                    >
                      <option value="Morning (10am - 1pm)" className={isCream ? 'bg-[#FAF3E0] text-[#664343]' : 'bg-[#161B26] text-white'}>Morning (10am-1pm)</option>
                      <option value="Afternoon (2pm - 5pm)" className={isCream ? 'bg-[#FAF3E0] text-[#664343]' : 'bg-[#161B26] text-white'}>Afternoon (2pm-5pm)</option>
                      <option value="Evening (5pm - 8pm)" className={isCream ? 'bg-[#FAF3E0] text-[#664343]' : 'bg-[#161B26] text-white'}>Evening (5pm-8pm)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className={`block text-xs font-bold mb-1.5 ${isCream ? 'text-[#664343]' : 'text-[#FAF8F5]'}`}>
                  Specific Requirements or Floorplan Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Need open kitchen island with bar counter & pet-friendly fabrics"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className={`w-full px-4 py-2 rounded-xl border text-sm font-medium outline-none resize-none transition-colors ${
                    isCream
                      ? 'bg-[#FAF3E0] border-[#795757]/30 text-[#664343] focus:border-[#664343] placeholder:text-[#916B6B]'
                      : 'bg-[#161B26] border-white/20 text-white focus:border-[#D4AF37] placeholder:text-[#64748B]'
                  }`}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`btn-shiny w-full py-3.5 rounded-full font-bold text-sm transition-all shadow-md active:scale-98 disabled:opacity-50 cursor-pointer ${
                  isCream
                    ? 'bg-gradient-to-r from-[#795757] via-[#916B6B] to-[#664343] text-[#FFF0D1] hover:brightness-110'
                    : 'bg-gradient-to-r from-[#D4AF37] via-[#E5C07B] to-[#C5A059] text-[#0A0D14] hover:from-[#E5C07B] hover:to-[#D4AF37]'
                }`}
              >
                {isSubmitting ? 'Scheduling Session...' : 'Confirm Free 3D Consultation →'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
