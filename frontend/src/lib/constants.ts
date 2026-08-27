import { FAQItem, ProjectCaseStudy, PropertyType, ReviewItem, RoomArea, StudioLocation } from '../types';

export const INDIA_STATES_AND_CITIES: Record<string, string[]> = {
  'Delhi (NCT)': [
    'Delhi NCR', 'New Delhi', 'Dwarka', 'South Delhi', 'Vasant Kunj', 'Saket',
    'Rohini', 'Pitampura', 'Janakpuri', 'Connaught Place', 'Laxmi Nagar',
    'Mayur Vihar', 'Karol Bagh', 'Hauz Khas', 'Punjabi Bagh', 'Civil Lines', 'Greater Kailash'
  ],
  'Maharashtra': [
    'Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik', 'Navi Mumbai', 'Aurangabad (Chhatrapati Sambhaji Nagar)',
    'Solapur', 'Kolhapur', 'Kalyan-Dombivli', 'Vasai-Virar', 'Amravati', 'Pimpri-Chinchwad', 'Panvel'
  ],
  'Karnataka': [
    'Bangalore (Bengaluru)', 'Mysore (Mysuru)', 'Hubli-Dharwad', 'Mangalore (Mangaluru)',
    'Belgaum (Belagavi)', 'Gulbarga (Kalaburagi)', 'Davanagere', 'Bellary', 'Shimoga (Shivamogga)', 'Tumkur', 'Udupi'
  ],
  'Punjab': [
    'Patiala', 'Chandigarh', 'Ludhiana', 'Amritsar', 'Jalandhar', 'Bathinda',
    'Mohali (SAS Nagar)', 'Hoshiarpur', 'Pathankot', 'Moga', 'Batala', 'Abohar'
  ],
  'Haryana': [
    'Gurugram (Gurgaon)', 'Faridabad', 'Panipat', 'Ambala', 'Yamunanagar',
    'Rohtak', 'Hisar', 'Karnal', 'Sonipat', 'Panchkula', 'Bhiwani', 'Sirsa', 'Bahadurgarh'
  ],
  'Uttar Pradesh': [
    'Noida', 'Greater Noida', 'Lucknow', 'Kanpur', 'Ghaziabad', 'Agra',
    'Varanasi', 'Prayagraj (Allahabad)', 'Meerut', 'Bareilly', 'Aligarh', 'Moradabad', 'Gorakhpur', 'Mathura', 'Ayodhya'
  ],
  'Telangana': [
    'Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam', 'Ramagundam', 'Secunderabad', 'Mahbubnagar'
  ],
  'Tamil Nadu': [
    'Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli (Trichy)', 'Salem', 'Tiruppur', 'Erode', 'Vellore', 'Tirunelveli'
  ],
  'Gujarat': [
    'Ahmedabad', 'Surat', 'Vadodara (Baroda)', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Gandhinagar', 'Junagadh', 'Anand'
  ],
  'West Bengal': [
    'Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri', 'Kharagpur', 'Bardhaman', 'Bally'
  ],
  'Rajasthan': [
    'Jaipur', 'Jodhpur', 'Kota', 'Bikaner', 'Ajmer', 'Udaipur', 'Bhilwara', 'Alwar', 'Sikar', 'Sri Ganganagar'
  ],
  'Kerala': [
    'Kochi (Cochin)', 'Thiruvananthapuram (Trivandrum)', 'Kozhikode (Calicut)', 'Thrissur', 'Kollam', 'Kannur', 'Alappuzha', 'Palakkad'
  ],
  'Madhya Pradesh': [
    'Indore', 'Bhopal', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar', 'Dewas', 'Satna', 'Ratlam', 'Rewa'
  ],
  'Andhra Pradesh': [
    'Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool', 'Rajahmundry', 'Tirupati', 'Kakinada', 'Anantapur'
  ],
  'Bihar': [
    'Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Purnia', 'Darbhanga', 'Bihar Sharif', 'Arrah', 'Begusarai'
  ],
  'Odisha': [
    'Bhubaneswar', 'Cuttack', 'Rourkela', 'Berhampur', 'Sambalpur', 'Puri', 'Balasore', 'Bhadrak'
  ],
  'Jharkhand': [
    'Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro Steel City', 'Deoghar', 'Hazaribagh'
  ],
  'Assam': [
    'Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat', 'Nagaon', 'Tinsukia', 'Tezpur'
  ],
  'Chhattisgarh': [
    'Raipur', 'Bhilai', 'Bilaspur', 'Korba', 'Rajnandgaon', 'Durg'
  ],
  'Goa': [
    'Panaji (North Goa)', 'Margao (South Goa)', 'Vasco da Gama', 'Mapusa', 'Ponda', 'Calangute', 'Candolim'
  ],
  'Himachal Pradesh': [
    'Shimla', 'Dharamshala', 'Manali', 'Solan', 'Mandi', 'Kullu', 'Baddi', 'Bilaspur'
  ],
  'Uttarakhand': [
    'Dehradun', 'Haridwar', 'Rishikesh', 'Haldwani', 'Roorkee', 'Nainital', 'Kashipur', 'Rudrapur'
  ],
  'Jammu and Kashmir': [
    'Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Udhampur', 'Kathua'
  ],
  'Chandigarh': [
    'Chandigarh (Sector 1-60)', 'Manimajra', 'Zirakpur Border', 'Panchkula-Chandigarh Tri-City'
  ],
  'Puducherry': [
    'Pondicherry Town', 'Oulgaret', 'Karaikal', 'Mahe', 'Yanam'
  ],
  'Ladakh': [
    'Leh', 'Kargil'
  ],
  'Sikkim': [
    'Gangtok', 'Namchi', 'Gyalshing', 'Mangan'
  ],
  'Tripura': [
    'Agartala', 'Dharmanagar', 'Udaipur', 'Kailashahar'
  ],
  'Meghalaya': [
    'Shillong', 'Tura', 'Jowai', 'Nongpoh'
  ],
  'Manipur': [
    'Imphal', 'Churachandpur', 'Thoubal', 'Bishnupur'
  ],
  'Nagaland': [
    'Kohima', 'Dimapur', 'Mokokchung', 'Tuensang'
  ],
  'Mizoram': [
    'Aizawl', 'Lunglei', 'Champhai', 'Serchhip'
  ],
  'Arunachal Pradesh': [
    'Itanagar', 'Naharlagun', 'Pasighat', 'Tawang'
  ],
  'Andaman and Nicobar Islands': [
    'Port Blair', 'Havelock Island', 'Neil Island'
  ],
  'Dadra and Nagar Haveli and Daman and Diu': [
    'Daman', 'Diu', 'Silvassa'
  ],
  'Lakshadweep': [
    'Kavaratti', 'Agatti', 'Andrott'
  ]
};

export const INDIAN_STATES = Object.keys(INDIA_STATES_AND_CITIES);

export const CITIES = [
  'Bangalore',
  'Mumbai',
  'Pune',
  'Delhi NCR',
  'Hyderabad',
  'Chennai',
  'Kolkata',
  'Ahmedabad',
  'Chandigarh',
  'Patiala',
  'Jaipur',
  'Lucknow',
  'Kochi',
  'Indore',
  ...INDIAN_STATES
];

export const PROPERTY_TYPES: { id: PropertyType; label: string; desc: string; baseAreaSqft: number }[] = [
  { id: '1 BHK', label: '1 BHK', desc: 'Compact & Functional Luxury', baseAreaSqft: 650 },
  { id: '2 BHK', label: '2 BHK', desc: 'Modern Family Living', baseAreaSqft: 1050 },
  { id: '3 BHK', label: '3 BHK', desc: 'Spacious & Sophisticated', baseAreaSqft: 1600 },
  { id: '4 BHK', label: '4 BHK', desc: 'Grand Living & Master Suites', baseAreaSqft: 2400 },
  { id: 'Villa', label: 'Luxury Villa', desc: 'Bespoke Architectural Masterpiece', baseAreaSqft: 3800 }
];

export const ROOM_AREAS: { id: RoomArea; label: string; icon: string; desc: string }[] = [
  { id: 'Living Room', label: 'Living Room', icon: 'Armchair', desc: 'TV unit, sofa wall, false ceiling & accent lighting' },
  { id: 'Modular Kitchen', label: 'Modular Kitchen', icon: 'Utensils', desc: 'Acrylic/PU finish, tandem boxes, soft-close hardware' },
  { id: 'Master Bedroom', label: 'Master Bedroom', icon: 'BedDouble', desc: 'Floor-to-ceiling wardrobe, bed back paneling & vanity' },
  { id: 'Bedroom 2', label: 'Guest / Bed 2', icon: 'Bed', desc: 'Sliding wardrobe, study ledge & storage' },
  { id: 'Bedroom 3', label: 'Kids / Bed 3', icon: 'Sparkles', desc: 'Playful themes, bunk/platform beds & library' },
  { id: 'Dining Area', label: 'Dining Area', icon: 'Coffee', desc: 'Crockery unit, dining wall paneling & chandelier' },
  { id: 'Pooja Unit', label: 'Pooja Mandir', icon: 'Flame', desc: 'CNC jali work, brass inlays & backlit marble' },
  { id: 'Balcony', label: 'Balcony Deck', icon: 'Sun', desc: 'Weatherproof deck flooring, vertical greens & bar ledge' },
  { id: 'Foyer', label: 'Entrance Foyer', icon: 'DoorOpen', desc: 'Shoe console, mirror wall & welcoming ambient glow' },
  { id: 'Bathrooms', label: 'Vanities & Baths', icon: 'Bath', desc: 'Quartz vanity, anti-fog mirror & shower partition' }
];

export const LUXURY_TIERS = [
  {
    id: 'Essentials',
    title: 'Essentials',
    tagline: 'Smart, Durable & Modern',
    multiplier: 1.0,
    priceNote: 'Starting ~₹4.5L (2BHK)',
    features: [
      'Commercial MR-grade plywood with 1mm laminate',
      'Hettich / Hafele basic soft-close channels',
      'Matte / Textured laminate finishes',
      'Standard ambient LED false ceiling',
      '5-Year Material Warranty'
    ]
  },
  {
    id: 'Luxury',
    title: 'Luxury',
    tagline: 'Premium Finishes & Designer Hardware',
    multiplier: 1.45,
    popular: true,
    priceNote: 'Starting ~₹7.5L (2BHK)',
    features: [
      'BWP Marine-grade 710 waterproof plywood',
      'High-gloss Acrylic & PU seamless shutters',
      'Blum / Grass concealed German hardware',
      'Profile lighting & magnetic track lights',
      'Fluted charcoal wall panels & stone accents',
      '5-Year Comprehensive Warranty'
    ]
  },
  {
    id: 'Ultra Luxury',
    title: 'Ultra Luxury',
    tagline: 'Bespoke Italian Veneer & Automation',
    multiplier: 2.1,
    priceNote: 'Starting ~₹14L+ (3BHK/Villa)',
    features: [
      'Natural Italian wood veneers & exotic marble inlays',
      'Motorized touch-to-open Blum Aventos systems',
      'Full Smart Home IoT lighting & blind automation',
      'Custom brushed gold / champagne PVD metal profiles',
      'Bespoke architectural furniture & artisan artifacts',
      'Lifetime Dedicated Concierge Maintenance'
    ]
  }
];

export const BRAND_PARTNERS = [
  { name: 'Hettich', category: 'German Hardware & Fittings', logoText: 'Hettich' },
  { name: 'Häfele', category: 'Architectural Hardware', logoText: 'HÄFELE' },
  { name: 'Blum', category: 'Premium Motion Systems', logoText: 'blum' },
  { name: 'Saint-Gobain', category: 'Fluted & Tinted Glass', logoText: 'SAINT-GOBAIN' },
  { name: 'Asian Paints', category: 'PU & Royal Finishes', logoText: 'asianpaints' },
  { name: 'Philips', category: 'Smart Architectural Lighting', logoText: 'PHILIPS' },
  { name: 'Greenply', category: 'Certified Marine Plywood', logoText: 'GREENPLY' },
  { name: 'CenturyPly', category: 'ViroKill Protected Ply', logoText: 'CENTURYPLY' },
  { name: 'Bosch', category: 'Built-in Kitchen Appliances', logoText: 'BOSCH' },
  { name: 'Kohler', category: 'Luxury Sanitaryware', logoText: 'KOHLER' }
];

export const HOW_WE_SERVE_STEPS = [
  {
    step: '01',
    title: 'Meet Your Interior Designer',
    desc: 'Connect 1-on-1 with an expert architect or designer. We understand your lifestyle, aesthetic taste, family requirements, and budget.',
    icon: 'Users',
    badge: 'Discovery'
  },
  {
    step: '02',
    title: 'Studio Walkthrough & Tactile Touch',
    desc: 'Visit our Experience Centre. Experience full-scale kitchen mockups, touch Italian veneers, test soft-close Blum hinges, and inspect lighting.',
    icon: 'Sparkles',
    badge: 'Experience'
  },
  {
    step: '03',
    title: 'Personalized 3D VR Renders',
    desc: 'Walk through your future home in photorealistic 3D VR before spending a single rupee on manufacturing. Infinite revisions until you love it.',
    icon: 'Layers',
    badge: '3D Simulation'
  },
  {
    step: '04',
    title: 'Material & Design Finalization',
    desc: 'Choose precise color codes, fabric textures, quartz counter slabs, hardware finishes, and smart automation modules.',
    icon: 'Sliders',
    badge: 'Customization'
  },
  {
    step: '05',
    title: 'Itemized Transparent Estimate',
    desc: 'Receive a transparent, unpadded bill of materials with zero hidden charges. What you see is what you pay.',
    icon: 'FileCheck',
    badge: 'Zero Hidden Costs'
  }
];

export const MILESTONE_ROADMAP = [
  {
    percentage: '10%',
    title: 'Design Booking',
    desc: 'Locks in your dedicated senior designer team, site 3D laser measurements, and initial floorplans.',
    deliverable: 'Floorplan Layouts & 3D Concepts'
  },
  {
    percentage: 'Survey',
    title: 'Laser Precision Survey',
    desc: 'Our technical survey engineers map walls, electrical points, plumbing lines, and beam clearances.',
    deliverable: 'Millimeter-Accurate CAD Specs'
  },
  {
    percentage: '50%',
    title: 'Factory Production Kickoff',
    desc: 'Automated CNC cutting, edge-banding, and German PU spray coating in our ISO 9001 precision factory.',
    deliverable: 'Flat-Pack Quality Checked Modules'
  },
  {
    percentage: '40%',
    title: 'Dispatch & On-Site Assembly',
    desc: 'All factory-finished modules arrive on site. Skilled master technicians assemble without dust or odor.',
    deliverable: 'Modular Fitting & False Ceilings'
  },
  {
    percentage: '100%',
    title: '45-Day Handover & Deep Clean',
    desc: 'Comprehensive 146-point quality audit, professional deep cleaning, and presentation of 5-year warranty card.',
    deliverable: 'Key Handover & Welcome Box'
  }
];

export const END_TO_END_SOLUTIONS = [
  {
    id: 'kitchens',
    title: 'Modular Kitchens',
    tagline: 'Ergonomic, Waterproof & German Precision',
    desc: 'Island kitchens, parallel galleys, and L-shaped designs engineered with marine ply and German tandem hardware.',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    count: '600+ Delivered',
    features: ['Anti-scratch Acrylic & Glass', 'Corner Carousel Pullouts', 'Built-in Appliance Columns']
  },
  {
    id: 'living',
    title: 'Living & Entertainment',
    tagline: 'The Grand Centrepiece of Your Home',
    desc: 'Fluted panel accent walls, floating Italian marble TV units, recessed profile lighting, and curated lounge seating.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    count: '800+ Styled',
    features: ['Acoustic Wall Paneling', 'Concealed Wire Management', 'Integrated Electric Fireplaces']
  },
  {
    id: 'wardrobes',
    title: 'Space-Saving Wardrobes',
    tagline: 'Walk-in Closets & Glass Finish Storage',
    desc: 'Walk-in closets, smooth soft-dampened sliding doors, and ultra-luxe tinted glass-finish wardrobes with sensor lighting.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
    count: '950+ Built',
    features: ['Walk-in Closets & Dressing Suites', 'Sliding Doors & Soft-Close Sliders', 'Glass-Finish & Tinted Profile Wardrobes']
  },
  {
    id: 'kids-bedroom',
    title: 'Kids Bedroom',
    tagline: 'Bunk Beds, Study Units & Vibrant Storage',
    desc: 'Playful and stimulating themes featuring custom modular bunk beds, integrated ergonomic study units, and vibrant organized storage.',
    image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80',
    count: '380+ Crafted',
    features: ['Bunk Beds & Loft Sleep Architecture', 'Integrated Ergonomic Study Units', 'Vibrant Child-Safe Modular Storage']
  },
  {
    id: 'guest-bedroom',
    title: 'Guest Bedroom',
    tagline: 'Minimalist, Space-Saving & Cozy',
    desc: 'Minimalist, space-saving, and cozy designs with concealed hydraulic storage beds, compact floating desks, and warm ambient palettes.',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80',
    count: '410+ Styled',
    features: ['Minimalist & Calming Aesthetics', 'Space-Saving Hydraulic Bed Storage', 'Cozy Ambient Warm-Dim Lighting']
  },
  {
    id: 'dining',
    title: 'Dining Space',
    tagline: 'Crockery Units & Bar Counters',
    desc: 'Sophisticated dining setups featuring customized crockery units, sleek bar counters, accent chandelier lighting, and designer dining arrangements.',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80',
    count: '520+ Designed',
    features: ['Custom Fluted Glass Crockery Units', 'Integrated Modern Bar Counters', 'Statement Accent & Chandelier Lighting', 'Curated Luxury Dining Setups']
  },
  {
    id: 'study',
    title: 'Home Office / Study',
    tagline: 'Workstations & Floating Shelves',
    desc: 'Ergonomic workstations, floating illuminated display shelves, fluted acoustic accent walls, and wire-concealed connectivity.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
    count: '490+ Built',
    features: ['Ergonomic High-Productivity Workstations', 'Floating Backlit Display Shelves', 'Acoustic Slat & Textured Accent Walls']
  },
  {
    id: 'mandir',
    title: 'Mandir / Pooja Room',
    tagline: 'Modern Marble & CNC Lattice Work',
    desc: 'Modern marble sanctuaries, precision CNC lattice work jali, backlit alabaster panels, and traditional wooden pooja units.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    count: '530+ Consecrated',
    features: ['Modern Marble & Backlit Onyx Inlays', 'Intricate CNC Lattice Work Jali', 'Solid Teakwood & Corian Pooja Units']
  },
  {
    id: 'balcony',
    title: 'Balcony & Terrace',
    tagline: 'Outdoor Decking & Vertical Gardens',
    desc: 'Resort-style outdoor balcony living featuring weatherproof composite decking, lush vertical gardens, and cozy seating nooks.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    count: '340+ Transformed',
    features: ['Weatherproof Outdoor Decking', 'Automated Drip Vertical Gardens', 'Cozy Relaxing Seating Nooks']
  },
  {
    id: 'foyer',
    title: 'Foyer & Entryway',
    tagline: 'Shoe Racks & Console Tables',
    desc: 'First impression grand entryways with integrated ventilated shoe racks, sleek console tables, decorative mirrors, and accent lighting.',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80',
    count: '620+ Curated',
    features: ['Ventilated Multi-Tier Shoe Racks', 'Floating Quartz & Wood Console Tables', 'Decorative Backlit Mirrors & Accent Lighting']
  },
  {
    id: 'bathrooms',
    title: 'Luxury Bathrooms',
    tagline: 'Vanity Units & Modern Tiling',
    desc: 'Spa-grade vanity units, recessed anti-fog illuminated mirrors, mood ambient lighting, and contemporary large-format tiling.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    count: '460+ Installed',
    features: ['Custom Waterproof Vanity Units', 'Ambient LED Niche & Mirror Lighting', 'Modern Large-Format Designer Tiling']
  }
];

export const SAMPLE_PROJECTS: ProjectCaseStudy[] = [
  {
    _id: 'proj-01',
    title: 'The Aurelia Penthouse',
    category: 'Full Home',
    style: 'Contemporary Luxury',
    city: 'Bangalore',
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    bhk: '4 BHK Duplex',
    areaSqft: 2850,
    costRange: '₹28 - 34 Lakhs',
    handoverDays: 42,
    description: 'An expansive luxury duplex in Indiranagar featuring champagne metal trims, fluted walnut paneling, and an open-concept island kitchen with waterfall quartz.',
    highlights: ['Italian Statuario Marble Wall', 'Blum Touch Motorized Kitchen', 'Smart Lutron Scene Lighting'],
    featured: true,
    rating: 5
  },
  {
    _id: 'proj-02',
    title: 'The Serene Zen Haven',
    category: 'Living Room',
    style: 'Modern Minimalist',
    city: 'Mumbai',
    images: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    bhk: '3 BHK Sea-View',
    areaSqft: 1750,
    costRange: '₹16 - 21 Lakhs',
    handoverDays: 38,
    description: 'A soothing Japandi-inspired interior in Bandra West emphasizing clean horizontal lines, warm oak tones, and bespoke curved plasterwork.',
    highlights: ['Micro-cement Feature Walls', 'Concealed Storage Walls', 'Floor-to-Ceiling Linen Drapes'],
    featured: true,
    rating: 5
  },
  {
    _id: 'proj-03',
    title: 'The Nordic Villa Retreat',
    category: 'Villa',
    style: 'Scandinavian',
    city: 'Pune',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    bhk: '5 BHK Villa',
    areaSqft: 4200,
    costRange: '₹42 - 50 Lakhs',
    handoverDays: 45,
    description: 'A sunlit architectural villa in Koregaon Park boasting double-height ceilings, floating teak staircases, and a custom backlit marble prayer sanctuary.',
    highlights: ['Double Height Chandelier Wall', 'Bespoke Teak Woodwork', 'Outdoor Bio-climatic Pergola'],
    featured: true,
    rating: 4.9
  },
  {
    _id: 'proj-04',
    title: 'The Emerald Gourmet Kitchen',
    category: 'Modular Kitchen',
    style: 'Contemporary Luxury',
    city: 'Hyderabad',
    images: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    bhk: '3 BHK High-rise',
    areaSqft: 220,
    costRange: '₹5.5 - 7.5 Lakhs',
    handoverDays: 28,
    description: 'Deep British racing green polyurethane kitchen cabinetry complemented by brushed gold hardware, integrated pantry towers, and breakfast bar.',
    highlights: ['Anti-Fingerprint PU Coating', 'Tandem Box Blum Runners', 'Hidden Spice & Cutlery Organizers'],
    featured: false,
    rating: 5
  },
  {
    _id: 'proj-05',
    title: 'The Velvet Master Suite',
    category: 'Master Bedroom',
    style: 'Neo-Classical',
    city: 'Delhi NCR',
    images: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
    bhk: '4 BHK Luxury Flat',
    areaSqft: 340,
    costRange: '₹6 - 8.5 Lakhs',
    handoverDays: 32,
    description: 'Plush velvet headboard wall paneling with brushed brass inserts, tinted fluted glass walk-in wardrobe, and integrated dresser.',
    highlights: ['Fluted Glass Sliding Closet', 'Integrated Warm Backlighting', 'Chesterfield Bench Ledge'],
    featured: false,
    rating: 4.9
  },
  {
    _id: 'proj-06',
    title: 'The Celestial Adventure Kids Suite',
    category: 'Kids Bedroom',
    style: 'Playful Modern',
    city: 'Bangalore',
    images: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80',
    bhk: '3 BHK Apartment',
    areaSqft: 260,
    costRange: '₹3.8 - 5.2 Lakhs',
    handoverDays: 25,
    description: 'Themes featuring custom modular bunk beds, integrated ergonomic study units, chalkboard activity walls, and vibrant organized storage cubes.',
    highlights: ['Bunk Beds with Integrated Safe Ladders', 'Ergonomic Dual Study Workstation', 'Vibrant Child-Friendly Soft Storage'],
    featured: true,
    rating: 5
  },
  {
    _id: 'proj-07',
    title: 'The Tranquil Guest Haven',
    category: 'Guest Bedroom',
    style: 'Minimalist Warmth',
    city: 'Pune',
    images: [
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80',
    bhk: '2 BHK Premium',
    areaSqft: 210,
    costRange: '₹3.2 - 4.5 Lakhs',
    handoverDays: 24,
    description: 'Minimalist, space-saving, and cozy designs featuring hydraulic lift-up storage beds, floating bedside desks, and soft ambient cove lights.',
    highlights: ['Space-Saving Hydraulic Bed Lift', 'Minimalist Oak Veneer Nightstands', 'Cozy Warm Dimmable Ambient Lighting'],
    featured: false,
    rating: 4.8
  },
  {
    _id: 'proj-08',
    title: 'The Grand Royale Dining Suite',
    category: 'Dining Space',
    style: 'Contemporary Luxury',
    city: 'Mumbai',
    images: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80',
    bhk: '4 BHK Residence',
    areaSqft: 280,
    costRange: '₹4.5 - 6.5 Lakhs',
    handoverDays: 26,
    description: 'Fluted glass crockery units, sleek backlit bar counters, sculptural chandelier accent lighting, and custom marble-top 8-seater dining setups.',
    highlights: ['Tinted Fluted Glass Crockery Units', 'Backlit Onyx Bar Counter', 'Sculptural Ring Accent Chandelier', 'Custom Quartz 8-Seater Setup'],
    featured: true,
    rating: 5
  },
  {
    _id: 'proj-09',
    title: 'The Executive Studio & Atelier',
    category: 'Home Office / Study',
    style: 'Modern Executive',
    city: 'Bangalore',
    images: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
    bhk: '3 BHK Penthouse',
    areaSqft: 190,
    costRange: '₹3.5 - 4.8 Lakhs',
    handoverDays: 22,
    description: 'Ergonomic walnut workstations, floating illuminated display shelves, acoustic wooden slat accent walls, and seamless cable concealment.',
    highlights: ['Ergonomic Sit-Stand Workstation', 'Floating LED-Lit Book Shelves', 'Acoustic Charcoal Wood Accent Wall'],
    featured: false,
    rating: 4.9
  },
  {
    _id: 'proj-10',
    title: 'The Lumina Glass Walk-in Suite',
    category: 'Space-Saving Wardrobes',
    style: 'Italian Modern',
    city: 'Hyderabad',
    images: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
    bhk: '4 BHK Duplex',
    areaSqft: 240,
    costRange: '₹5.0 - 7.2 Lakhs',
    handoverDays: 26,
    description: 'Walk-in closets, smooth soft-dampened sliding doors, and ultra-luxe tinted glass-finish wardrobes with proximity sensor lighting.',
    highlights: ['Floor-to-Ceiling Tinted Glass Doors', 'Walk-in Dressing Island with Velvet Trays', 'Proximity Sensor Profile Lighting'],
    featured: true,
    rating: 5
  },
  {
    _id: 'proj-11',
    title: 'The Divine Sanctum Pooja Chamber',
    category: 'Mandir / Pooja Room',
    style: 'Sacred Traditional-Contemporary',
    city: 'Delhi NCR',
    images: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    bhk: 'Villa & Apartments',
    areaSqft: 140,
    costRange: '₹3.2 - 5.5 Lakhs',
    handoverDays: 20,
    description: 'Modern Italian marble sanctums, intricate CNC lattice work jali, backlit onyx backdrops, and solid Burmese teakwood pooja units.',
    highlights: ['Statuario Marble & CNC Lattice Jali', 'Backlit Translucent Sacred Motif', 'Teakwood Storage & Diya Drawers'],
    featured: true,
    rating: 5
  },
  {
    _id: 'proj-12',
    title: 'The Veranda Sky Deck & Garden',
    category: 'Balcony & Terrace',
    style: 'Tropical Modern',
    city: 'Bangalore',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    bhk: '3 BHK Deck',
    areaSqft: 180,
    costRange: '₹2.8 - 4.2 Lakhs',
    handoverDays: 18,
    description: 'Outdoor composite wooden decking, lush automated vertical gardens, warm weatherproof lighting, and cozy corner seating nooks.',
    highlights: ['All-Weather Composite Decking', 'Automated Drip Vertical Garden', 'Cozy Rattan & Teak Seating Nook'],
    featured: false,
    rating: 4.9
  },
  {
    _id: 'proj-13',
    title: 'The Arrival Grand Foyer',
    category: 'Foyer & Entryway',
    style: 'Modern Luxe',
    city: 'Mumbai',
    images: [
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80',
    bhk: '3 BHK High-rise',
    areaSqft: 120,
    costRange: '₹2.5 - 3.8 Lakhs',
    handoverDays: 16,
    description: 'Integrated ventilated shoe racks, floating quartz console tables, backlit decorative bronze mirrors, and warm accent welcome lighting.',
    highlights: ['Ventilated Integrated Shoe Console', 'Floating Italian Quartz Console', 'Backlit Decorative Round Mirror', 'Accent Ceiling Track Spots'],
    featured: false,
    rating: 4.8
  },
  {
    _id: 'proj-14',
    title: 'The Aura Spa Bathroom Suite',
    category: 'Luxury Bathrooms',
    style: 'Spa Minimalist',
    city: 'Bangalore',
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    bhk: '4 BHK Penthouse',
    areaSqft: 130,
    costRange: '₹3.0 - 4.5 Lakhs',
    handoverDays: 20,
    description: 'Floating waterproof vanity units, anti-fog touch backlit mirrors, recessed ambient niche lighting, and contemporary large-format tiling.',
    highlights: ['Floating Fluted Vanity Unit', 'Anti-Fog Touch Smart Mirror', 'Recessed Shower Niche Ambient Glow', 'Large Format Porcelain Tiling'],
    featured: false,
    rating: 5
  }
];

export const TESTIMONIALS: ReviewItem[] = [
  {
    id: 'rev-01',
    name: 'Vikram & Ananya Sharma',
    city: 'Bangalore (Prestige Golfshire)',
    property: '4 BHK Villa Interior',
    quote: 'Spiritual Home Solutions made our villa feel like a 5-star sanctuary. Their 3D VR walkthrough gave us 100% confidence, and the handover was completed on day 43 with zero defects. Truly exceptional.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    designer: 'Ar. Tanya Saxena',
    verified: true
  },
  {
    id: 'rev-02',
    name: 'Rajesh & Meera Kulkarni',
    city: 'Mumbai (Lodha World One)',
    property: '3 BHK Sea-View Apartment',
    quote: 'The German hardware and marine ply quality is top tier. Our modular kitchen and fluted TV wall look straight out of Architectural Digest. The transparent milestone payment system gave us complete peace of mind.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    designer: 'Rahul Deshmukh',
    verified: true
  },
  {
    id: 'rev-03',
    name: 'Dr. Siddharth & Pooja Mehta',
    city: 'Pune (Koregaon Park)',
    property: '3 BHK Full Home Renovation',
    quote: 'From the initial studio visit in Pune to the final deep cleaning, the execution was flawless. No noisy dust on-site because everything came factory finished. Highly recommend their Ultra Luxury package!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    designer: 'Sneha Patel',
    verified: true
  }
];

export const COMPANY_DETAILS = {
  name: 'Spiritual Home Solutions',
  tagline: 'Bespoke Luxury Interiors & Custom Furniture',
  email: 'Spiritualhomesolutions4445@gmail.com',
  phone: '1800-419-9999',
  address: 'D-299 Focal Point Patiala-147001, Punjab',
  socials: {
    instagram: 'https://www.instagram.com/spiritualhomesolutions4445/',
    facebook: 'https://www.facebook.com/spiritualhomesolutions',
    instagramHandle: '@spiritualhomesolutions4445',
    facebookHandle: 'Spiritual Home Solutions'
  }
};

export const STUDIO_LOCATIONS: StudioLocation[] = [
  {
    id: 'patiala-focal-point',
    city: 'Patiala (Punjab)',
    name: 'Patiala Flagship Factory & Studio',
    address: 'D-299 Focal Point, Patiala, Punjab 147001',
    phone: '+91 175 299 4445',
    timings: 'Open Daily: 9:30 AM - 8:00 PM',
    mapsUrl: 'https://maps.google.com',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'bengaluru-hsr',
    city: 'Bangalore',
    name: 'HSR Layout Flagship Studio',
    address: 'Plot 412, 14th Main Road, Sector 4, HSR Layout, Bengaluru, Karnataka 560102',
    phone: '+91 80 4718 9000',
    timings: 'Open Daily: 10:00 AM - 8:30 PM',
    mapsUrl: 'https://maps.google.com',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'mumbai-andheri',
    city: 'Mumbai',
    name: 'Andheri West Luxury Studio',
    address: '6th Floor, Signature Tower, Veera Desai Road, Andheri West, Mumbai, Maharashtra 400053',
    phone: '+91 22 6824 5000',
    timings: 'Open Daily: 10:30 AM - 9:00 PM',
    mapsUrl: 'https://maps.google.com',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'pune-kp',
    city: 'Pune',
    name: 'Koregaon Park Experience Centre',
    address: 'Hermes Waves, Lane 7, Koregaon Park, Pune, Maharashtra 411001',
    phone: '+91 20 4911 3000',
    timings: 'Open Daily: 10:00 AM - 8:00 PM',
    mapsUrl: 'https://maps.google.com',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'delhi-gurgaon',
    city: 'Delhi NCR',
    name: 'Golf Course Road Studio',
    address: 'Horizon Plaza, Sector 43, Golf Course Road, Gurugram, Haryana 122002',
    phone: '+91 124 489 7000',
    timings: 'Open Daily: 10:30 AM - 8:30 PM',
    mapsUrl: 'https://maps.google.com',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Process & Timelines',
    question: 'How does the 45-day move-in guarantee work?',
    answer: 'Once 3D designs and engineering drawings are approved, our automated factory manufactures all modular components. On-site installation takes only 15–20 days. If we miss the 45-day handover deadline for modular works, we pay you rent for every day delayed.'
  },
  {
    id: 'faq-2',
    category: 'Pricing & Estimation',
    question: 'Are there any hidden costs after the initial quotation?',
    answer: 'No. We provide an itemized Bill of Quantities (BOQ) with fixed prices for materials, hardware, and labor. The price is locked upon signing the agreement, with zero surprises or escalation.'
  },
  {
    id: 'faq-3',
    category: 'Quality & Warranty',
    question: 'What is covered under the 5-Year Warranty?',
    answer: 'Our 5-year warranty covers all structural woodwork against delamination, borer, and termite infestation, as well as lifetime functional warranty on German hardware (Hettich/Blum hinges and drawer runners).'
  },
  {
    id: 'faq-4',
    category: 'Customization',
    question: 'Can I customize finishes, colors, and internal wardrobe layouts?',
    answer: 'Absolutely. Every single cabinet, shelf height, veneer grain, handle finish, and lighting strip is 100% custom-tailored to your lifestyle and taste.'
  },
  {
    id: 'faq-5',
    category: 'Experience Studio',
    question: 'What happens during an Experience Studio visit?',
    answer: 'You will meet your dedicated architect, explore full-scale kitchen mockups, test real hardware, feel veneer and quartz slabs, and receive a free preliminary 3D layout of your home.'
  }
];
