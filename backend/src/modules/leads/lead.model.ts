import mongoose, { Schema, Document, Model } from 'mongoose';

export type LeadStatus = 'New' | 'Contacted' | 'In Consultation' | 'Converted' | 'Closed';
export type LeadSource = 'Calculator' | 'Consultation Modal' | 'Studio Visit' | 'Category Page';
export type LuxuryTier = 'Essentials' | 'Luxury' | 'Ultra Luxury';

export interface ILead extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  phone: string;
  email?: string;
  city: string;
  propertyType: string;
  luxuryTier: LuxuryTier;
  selectedAreas: string[];
  estimatedPriceMin: number;
  estimatedPriceMax: number;
  status: LeadStatus;
  source: LeadSource;
  preferredDate?: Date;
  preferredTimeSlot?: string;
  studioLocation?: string;
  notes?: string;
  isDeleted: boolean;
  deletedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILead>(
  {
    name: { type: String, required: true, trim: true, index: true },
    phone: { type: String, required: true, trim: true, index: true },
    email: { type: String, trim: true, lowercase: true },
    city: { type: String, required: true, trim: true, index: true },
    propertyType: { type: String, required: true, default: 'Custom' },
    luxuryTier: {
      type: String,
      enum: ['Essentials', 'Luxury', 'Ultra Luxury'],
      default: 'Essentials'
    },
    selectedAreas: [{ type: String }],
    estimatedPriceMin: { type: Number, default: 0 },
    estimatedPriceMax: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'In Consultation', 'Converted', 'Closed'],
      default: 'New',
      index: true
    },
    source: {
      type: String,
      enum: ['Calculator', 'Consultation Modal', 'Studio Visit', 'Category Page'],
      required: true,
      index: true
    },
    preferredDate: { type: Date },
    preferredTimeSlot: { type: String },
    studioLocation: { type: String },
    notes: { type: String },
    isDeleted: { type: Boolean, default: false, index: true },
    deletedAt: { type: Date }
  },
  {
    timestamps: true
  }
);

// Compound indexes for performant pipeline queries
LeadSchema.index({ isDeleted: 1, createdAt: -1 });
LeadSchema.index({ isDeleted: 1, status: 1, city: 1 });

export const Lead: Model<ILead> = mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema);
