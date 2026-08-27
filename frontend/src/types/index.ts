export type PropertyType = '1 BHK' | '2 BHK' | '3 BHK' | '4 BHK' | 'Villa';

export type LuxuryTier = 'Essentials' | 'Luxury' | 'Ultra Luxury';

export type RoomArea =
  | 'Living Room'
  | 'Modular Kitchen'
  | 'Master Bedroom'
  | 'Bedroom 2'
  | 'Bedroom 3'
  | 'Dining Area'
  | 'Pooja Unit'
  | 'Balcony'
  | 'Foyer'
  | 'Bathrooms';

export interface EstimateResult {
  minEstimate: number;
  maxEstimate: number;
  breakdown: {
    baseCost: number;
    propertyMultiplier: number;
    tierMultiplier: number;
    selectedAreasCount: number;
  };
  currency: string;
  formattedMin: string;
  formattedMax: string;
}

export interface LeadSubmissionPayload {
  name: string;
  phone: string;
  email?: string;
  city: string;
  propertyType: PropertyType;
  selectedAreas: RoomArea[];
  luxuryTier: LuxuryTier;
  pincode?: string;
}

export interface ConsultationPayload {
  name: string;
  phone: string;
  email?: string;
  city: string;
  propertyType?: PropertyType;
  luxuryTier?: LuxuryTier;
  preferredDate?: string;
  preferredTimeSlot?: string;
  notes?: string;
}

export interface StudioVisitPayload {
  name: string;
  phone: string;
  email?: string;
  city: string;
  studioLocation: string;
  preferredDate: string;
  preferredTimeSlot: string;
}

export interface ProjectCaseStudy {
  _id: string;
  title: string;
  category: string;
  style: string;
  city: string;
  images: string[];
  thumbnail: string;
  bhk: string;
  areaSqft?: number;
  costRange: string;
  handoverDays: number;
  description: string;
  highlights: string[];
  featured: boolean;
  rating: number;
}

export interface ReviewItem {
  id: string;
  name: string;
  city: string;
  property: string;
  quote: string;
  rating: number;
  image: string;
  designer: string;
  verified: boolean;
}

export interface StudioLocation {
  id: string;
  city: string;
  name: string;
  address: string;
  phone: string;
  timings: string;
  mapsUrl: string;
  image: string;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}
