'use client';

import React, { useState } from 'react';
import { ArrowRight, Sparkles, MoveRight, CheckCircle2 } from 'lucide-react';

interface OfferingsSectionProps {
  onOpenConsultation: () => void;
}

const CATEGORY_TABS = [
  'All Spaces',
  'Kitchen & Dining',
  'Bedrooms & Closets',
  'Living & Workspaces',
  'Sanctums & Outdoor',
  'Turnkey & Makeovers'
];

const CORE_OFFERINGS = [
  {
    title: 'Modular Kitchens',
    category: 'Kitchen & Dining',
    tag: 'German Precision',
    startingPrice: 'From ₹1.8 Lakhs',
    desc: 'High-gloss acrylic kitchens, island setups, and German tandem box hardware with waterproof marine ply.',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    bullets: ['100% Waterproof Marine Plywood', 'Soft-close Blum/Hettich Runners', 'Anti-Fingerprint PU Coatings'],
  },
  {
    title: 'Dining Space',
    category: 'Kitchen & Dining',
    tag: 'Gourmet Elegance',
    startingPrice: 'From ₹1.6 Lakhs',
    desc: 'Crockery units, bar counters, accent lighting, and custom marble-top dining setups.',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80',
    bullets: ['Fluted Glass Crockery Units', 'Integrated Modern Bar Counters', 'Statement Accent Chandelier Lighting'],
  },
  {
    title: 'Master Bedroom',
    category: 'Bedrooms & Closets',
    tag: 'Sanctuary Living',
    startingPrice: 'From ₹2.2 Lakhs',
    desc: 'Plush velvet headboard wall paneling, tinted glass walk-in wardrobe, and integrated vanity dressers.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
    bullets: ['Fluted Glass Sliding Closet', 'Integrated Warm Backlighting', 'Chesterfield Bench Ledge'],
  },
  {
    title: 'Kids Bedroom',
    category: 'Bedrooms & Closets',
    tag: 'Playful Innovation',
    startingPrice: 'From ₹1.4 Lakhs',
    desc: 'Themes featuring custom modular bunk beds, integrated study units, and vibrant organized storage.',
    image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80',
    bullets: ['Bunk Beds & Loft Sleep Architecture', 'Integrated Ergonomic Study Units', 'Vibrant Child-Safe Modular Storage'],
  },
  {
    title: 'Guest Bedroom',
    category: 'Bedrooms & Closets',
    tag: 'Minimalist & Cozy',
    startingPrice: 'From ₹1.2 Lakhs',
    desc: 'Minimalist, space-saving, and cozy designs featuring hydraulic lift-up storage beds and floating desks.',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80',
    bullets: ['Space-Saving Hydraulic Bed Lift', 'Minimalist Oak Veneer Nightstands', 'Cozy Warm Dimmable Ambient Lighting'],
  },
  {
    title: 'Space-Saving Wardrobes',
    category: 'Bedrooms & Closets',
    tag: 'Walk-in Precision',
    startingPrice: 'From ₹1.1 Lakhs',
    desc: 'Walk-in closets, smooth soft-dampened sliding doors, and ultra-luxe tinted glass-finish wardrobes.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
    bullets: ['Floor-to-Ceiling Tinted Glass Doors', 'Walk-in Dressing Island with Velvet Trays', 'Proximity Sensor Profile Lighting'],
  },
  {
    title: 'Living & Entertainment',
    category: 'Living & Workspaces',
    tag: 'Centrepiece Luxury',
    startingPrice: 'From ₹1.5 Lakhs',
    desc: 'Fluted panel accent walls, floating Italian marble TV units, and recessed profile lighting.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    bullets: ['Acoustic Wall Paneling', 'Concealed Wire Management', 'Integrated Electric Fireplaces'],
  },
  {
    title: 'Home Office / Study',
    category: 'Living & Workspaces',
    tag: 'Executive Productivity',
    startingPrice: 'From ₹95,000',
    desc: 'Ergonomic workstations, floating illuminated display shelves, and acoustic accent walls.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
    bullets: ['Ergonomic Sit-Stand Workstation', 'Floating LED-Lit Book Shelves', 'Acoustic Charcoal Wood Accent Wall'],
  },
  {
    title: 'Mandir / Pooja Room',
    category: 'Sanctums & Outdoor',
    tag: 'Sacred Sanctum',
    startingPrice: 'From ₹85,000',
    desc: 'Modern marble sanctuaries, precision CNC lattice work jali, and solid wooden pooja units.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    bullets: ['Modern Marble & CNC Lattice Jali', 'Backlit Translucent Sacred Motif', 'Solid Teakwood & Corian Pooja Units'],
  },
  {
    title: 'Balcony & Terrace',
    category: 'Sanctums & Outdoor',
    tag: 'Outdoor Oasis',
    startingPrice: 'From ₹75,000',
    desc: 'Outdoor composite wooden decking, lush automated vertical gardens, and cozy seating nooks.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    bullets: ['All-Weather Composite Decking', 'Automated Drip Vertical Gardens', 'Cozy Relaxing Seating Nooks'],
  },
  {
    title: 'Foyer & Entryway',
    category: 'Sanctums & Outdoor',
    tag: 'Grand Arrival',
    startingPrice: 'From ₹65,000',
    desc: 'Integrated ventilated shoe racks, floating quartz console tables, decorative mirrors, and accent lighting.',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80',
    bullets: ['Ventilated Multi-Tier Shoe Racks', 'Floating Quartz & Wood Console Tables', 'Decorative Backlit Mirrors & Accent Lighting'],
  },
  {
    title: 'Luxury Bathrooms',
    category: 'Sanctums & Outdoor',
    tag: 'Spa Sanctuary',
    startingPrice: 'From ₹90,000',
    desc: 'Spa-grade vanity units, recessed anti-fog illuminated mirrors, mood ambient lighting, and modern tiling.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    bullets: ['Custom Waterproof Vanity Units', 'Ambient LED Niche & Mirror Lighting', 'Modern Large-Format Designer Tiling'],
  },
  {
    title: 'Full Home Interiors',
    category: 'Turnkey & Makeovers',
    tag: 'Turnkey Luxury',
    startingPrice: 'From ₹4.5 Lakhs (2BHK)',
    desc: 'Complete end-to-end bespoke transformations for 2 BHK, 3 BHK, 4 BHK apartments, penthouses, and villas.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    bullets: ['False Ceilings & Magnetic Lighting', 'Designer Wall Paneling & Paint', 'Complete Deep Clean & Handover'],
  },
  {
    title: 'Luxury Makeovers & Renovations',
    category: 'Turnkey & Makeovers',
    tag: 'Reimagined Architecture',
    startingPrice: 'Custom Quote',
    desc: 'Demolition, civil modifications, Italian marble flooring replacement, bathroom vanity suites, and premium rewiring.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    bullets: ['Civil, Tile & Plumbing Overhaul', 'Custom Teakwood & Corian Works', 'Dedicated Site Project Manager'],
  }
];

export const OfferingsSection: React.FC<OfferingsSectionProps> = ({ onOpenConsultation }) => {
  const [activeTab, setActiveTab] = useState('All Spaces');

  const filteredOfferings = activeTab === 'All Spaces'
    ? CORE_OFFERINGS
    : CORE_OFFERINGS.filter((item) => item.category === activeTab);

  return (
    <section id="offerings" className="py-20 sm:py-28 bg-[#0A0D14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-3 border border-[#D4AF37]/30">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> End-To-End Capabilities
            </div>
            <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
              Bespoke Spaces, <span className="gold-gradient-text italic font-normal">Flawlessly Built</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              From individual modular modules to turnkey architectural transformations, discover our curated interior execution capabilities.
            </p>
          </div>

          <button
            onClick={onOpenConsultation}
            className="btn-shiny self-start md:self-end inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#111622] hover:bg-[#161B26] text-white text-xs sm:text-sm font-bold transition-all shadow-md group border border-[#D4AF37]/40 cursor-pointer"
          >
            <span>Explore All Designs</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Category Filters for Bespoke Spaces */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-10">
          {CATEGORY_TABS.map((tab) => (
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

        {/* Offerings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredOfferings.map((offering, idx) => (
            <div
              key={idx}
              className="group relative bg-[#111622]/90 rounded-3xl overflow-hidden shadow-lg hover:shadow-[0_12px_40px_rgba(212,175,55,0.2)] transition-all duration-500 border border-white/10 hover:border-[#D4AF37]/70 flex flex-col glow-on-hover"
            >
              {/* Image Container */}
              <div className="relative h-56 w-full overflow-hidden bg-neutral-900">
                <img
                  src={offering.image}
                  alt={offering.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111622] via-black/40 to-transparent" />
                
                {/* Top Tag */}
                <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0A0D14]/90 backdrop-blur-md text-[11px] font-extrabold text-[#D4AF37] shadow-sm uppercase tracking-wider border border-[#D4AF37]/40">
                  {offering.tag}
                </div>

                {/* Starting Price badge */}
                <div className="absolute bottom-3.5 left-3.5 text-white">
                  <div className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-wide">Starting At</div>
                  <div className="text-sm font-extrabold text-white">{offering.startingPrice}</div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif-luxury font-bold text-xl text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                    {offering.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-4">
                    {offering.desc}
                  </p>

                  <div className="space-y-2 pt-3 border-t border-white/10">
                    {offering.bullets.map((bullet, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs font-medium text-[#E2E8F0]">
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4">
                  <button
                    onClick={onOpenConsultation}
                    className="w-full py-3 rounded-xl bg-white/5 hover:bg-gradient-to-r hover:from-[#D4AF37] hover:to-[#B89730] text-white hover:text-[#0A0D14] text-xs font-bold transition-all border border-[#D4AF37]/30 flex items-center justify-center gap-1.5 group-hover:border-[#D4AF37] cursor-pointer shadow-xs"
                  >
                    <span>Get Custom Estimate</span>
                    <MoveRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
