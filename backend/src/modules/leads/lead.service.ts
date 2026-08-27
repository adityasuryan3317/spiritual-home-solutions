import { Lead, LuxuryTier, LeadStatus, LeadSource } from './lead.model.js';
import { escapeRegex } from '../../utils/regex.js';

interface CalculateInput {
  name: string;
  phone: string;
  email?: string;
  city: string;
  propertyType: string;
  luxuryTier: LuxuryTier;
  selectedAreas: string[];
  preferredContactTime?: string;
}

interface ConsultationInput {
  name: string;
  phone: string;
  email?: string;
  city: string;
  propertyType: string;
  luxuryTier: LuxuryTier;
  preferredDate?: string;
  preferredTimeSlot?: string;
  notes?: string;
}

interface StudioVisitInput {
  name: string;
  phone: string;
  email?: string;
  city: string;
  studioLocation: string;
  preferredDate: string;
  preferredTimeSlot: string;
  notes?: string;
}

interface LeadsFilter {
  page: number;
  limit: number;
  status?: LeadStatus;
  city?: string;
  source?: LeadSource;
  luxuryTier?: LuxuryTier;
  search?: string;
}

const PROPERTY_BASE: Record<string, number> = {
  '1 BHK': 180000,
  '2 BHK': 280000,
  '3 BHK': 380000,
  '4+ BHK': 500000,
  'Villa': 750000,
  'Commercial / Office': 300000,
  'Custom': 200000
};

const AREA_COSTS: Record<string, number> = {
  'Kitchen': 90000,
  'Modular Kitchen': 90000,
  'Master Bedroom': 80000,
  'Bedroom': 60000,
  'Living Room': 70000,
  'Bathroom & Vanity': 35000,
  'Vanity & Bathroom': 35000,
  'Dining': 40000,
  'Space Savers / Study': 45000,
  'Pooja Unit': 25000,
  'Foyer': 20000
};

const TIER_MULTIPLIER: Record<LuxuryTier, { min: number; max: number }> = {
  Essentials: { min: 1.0, max: 1.15 },
  Luxury: { min: 1.45, max: 1.7 },
  'Ultra Luxury': { min: 2.1, max: 2.5 }
};

export class LeadService {
  static calculatePrice(propertyType: string, luxuryTier: LuxuryTier, selectedAreas: string[]) {
    const base = PROPERTY_BASE[propertyType] ?? 250000;
    const areasTotal = selectedAreas.reduce((acc, area) => {
      return acc + (AREA_COSTS[area] ?? 50000);
    }, 0);

    const subtotal = base + areasTotal;
    const multiplier = TIER_MULTIPLIER[luxuryTier] || TIER_MULTIPLIER.Luxury;

    const estimatedPriceMin = Math.round((subtotal * multiplier.min) / 1000) * 1000;
    const estimatedPriceMax = Math.round((subtotal * multiplier.max) / 1000) * 1000;

    return {
      subtotal,
      estimatedPriceMin,
      estimatedPriceMax,
      formattedEstimate: `₹${(estimatedPriceMin / 100000).toFixed(1)}L - ₹${(estimatedPriceMax / 100000).toFixed(1)}L`
    };
  }

  static async calculateAndCreateLead(input: CalculateInput) {
    const { estimatedPriceMin, estimatedPriceMax, formattedEstimate } = this.calculatePrice(
      input.propertyType,
      input.luxuryTier,
      input.selectedAreas
    );

    const lead = await Lead.create({
      name: input.name,
      phone: input.phone,
      email: input.email || undefined,
      city: input.city,
      propertyType: input.propertyType,
      luxuryTier: input.luxuryTier,
      selectedAreas: input.selectedAreas,
      estimatedPriceMin,
      estimatedPriceMax,
      status: 'New',
      source: 'Calculator',
      notes: input.preferredContactTime ? `Preferred contact time: ${input.preferredContactTime}` : undefined
    });

    return {
      leadId: lead._id.toString(),
      estimatedPriceMin,
      estimatedPriceMax,
      formattedEstimate,
      luxuryTier: input.luxuryTier,
      propertyType: input.propertyType,
      selectedAreas: input.selectedAreas
    };
  }

  static async bookConsultation(input: ConsultationInput) {
    const { estimatedPriceMin, estimatedPriceMax } = this.calculatePrice(
      input.propertyType,
      input.luxuryTier,
      ['Modular Kitchen', 'Master Bedroom', 'Living Room']
    );

    const lead = await Lead.create({
      name: input.name,
      phone: input.phone,
      email: input.email || undefined,
      city: input.city,
      propertyType: input.propertyType,
      luxuryTier: input.luxuryTier,
      selectedAreas: ['Modular Kitchen', 'Master Bedroom', 'Living Room'],
      estimatedPriceMin,
      estimatedPriceMax,
      status: 'New',
      source: 'Consultation Modal',
      preferredDate: input.preferredDate ? new Date(input.preferredDate) : undefined,
      preferredTimeSlot: input.preferredTimeSlot,
      notes: input.notes
    });

    return lead;
  }

  static async bookStudioVisit(input: StudioVisitInput) {
    const lead = await Lead.create({
      name: input.name,
      phone: input.phone,
      email: input.email || undefined,
      city: input.city,
      propertyType: 'Studio Visit Booking',
      luxuryTier: 'Luxury',
      estimatedPriceMin: 0,
      estimatedPriceMax: 0,
      status: 'New',
      source: 'Studio Visit',
      studioLocation: input.studioLocation,
      preferredDate: new Date(input.preferredDate),
      preferredTimeSlot: input.preferredTimeSlot,
      notes: input.notes
    });

    return lead;
  }

  static async getLeads(filters: LeadsFilter) {
    const query: Record<string, unknown> = { isDeleted: false };

    if (filters.status) query.status = filters.status;
    if (filters.city) query.city = new RegExp(escapeRegex(filters.city), 'i');
    if (filters.source) query.source = filters.source;
    if (filters.luxuryTier) query.luxuryTier = filters.luxuryTier;

    if (filters.search) {
      const searchRegex = new RegExp(escapeRegex(filters.search), 'i');
      query.$or = [{ name: searchRegex }, { phone: searchRegex }, { email: searchRegex }, { city: searchRegex }];
    }

    const page = Math.max(1, Number(filters.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(filters.limit) || 20));
    const skip = (page - 1) * limit;

    const [leads, total] = await Promise.all([
      Lead.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Lead.countDocuments(query)
    ]);

    const totalPages = Math.ceil(total / limit) || 1;

    return {
      leads,
      pagination: {
        total,
        page,
        limit,
        totalPages
      }
    };
  }

  static async updateLead(id: string, updates: { status?: LeadStatus; notes?: string }) {
    const lead = await Lead.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { $set: updates },
      { returnDocument: 'after' }
    );

    if (!lead) {
      const err = new Error('Lead not found') as Error & { statusCode?: number; code?: string };
      err.statusCode = 404;
      err.code = 'NOT_FOUND';
      throw err;
    }
    return lead;
  }

  static async deleteLead(id: string) {
    const lead = await Lead.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { $set: { isDeleted: true, deletedAt: new Date() } },
      { returnDocument: 'after' }
    );

    if (!lead) {
      const err = new Error('Lead not found') as Error & { statusCode?: number; code?: string };
      err.statusCode = 404;
      err.code = 'NOT_FOUND';
      throw err;
    }
    return lead;
  }

  static async generateCSV(): Promise<string> {
    const leads = await Lead.find({ isDeleted: false }).sort({ createdAt: -1 });

    const headers = [
      'Lead ID',
      'Created At',
      'Name',
      'Phone',
      'Email',
      'City',
      'Property Type',
      'Luxury Tier',
      'Selected Areas',
      'Estimate Min (INR)',
      'Estimate Max (INR)',
      'Status',
      'Source',
      'Studio Location',
      'Preferred Date',
      'Preferred Time Slot',
      'Notes'
    ];

    const escapeCSV = (val: unknown): string => {
      if (val === null || val === undefined) return '""';
      const str = String(val).replace(/"/g, '""');
      return `"${str}"`;
    };

    const rows = leads.map((l) => [
      escapeCSV(l._id.toString()),
      escapeCSV(l.createdAt.toISOString()),
      escapeCSV(l.name),
      escapeCSV(l.phone),
      escapeCSV(l.email || ''),
      escapeCSV(l.city),
      escapeCSV(l.propertyType),
      escapeCSV(l.luxuryTier),
      escapeCSV(l.selectedAreas?.join(', ') || ''),
      escapeCSV(l.estimatedPriceMin),
      escapeCSV(l.estimatedPriceMax),
      escapeCSV(l.status),
      escapeCSV(l.source),
      escapeCSV(l.studioLocation || ''),
      escapeCSV(l.preferredDate ? l.preferredDate.toISOString().split('T')[0] : ''),
      escapeCSV(l.preferredTimeSlot || ''),
      escapeCSV(l.notes || '')
    ]);

    // Prepend UTF-8 BOM (\uFEFF) so Excel opens UTF-8 characters without corruption
    return '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
  }
}
