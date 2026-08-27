import mongoose, { Schema, Document, Model } from 'mongoose';

export type ProjectCategory =
  | 'modular-kitchen'
  | 'wardrobes'
  | 'space-savers'
  | 'office-school'
  | 'vanity-bathrooms'
  | 'doors-windows-living'
  | 'full-home';

export interface IProject extends Document {
  _id: mongoose.Types.ObjectId;
  title: string;
  city: string;
  bhkType: string;
  budgetRange: string;
  category: ProjectCategory;
  beforeImageUrl: string;
  afterImageUrl: string;
  galleryImages: string[];
  clientName: string;
  testimonialText: string;
  rating: number;
  featured: boolean;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true, index: true },
    bhkType: { type: String, required: true, trim: true, index: true },
    budgetRange: { type: String, required: true, trim: true, index: true },
    category: {
      type: String,
      enum: [
        'modular-kitchen',
        'wardrobes',
        'space-savers',
        'office-school',
        'vanity-bathrooms',
        'doors-windows-living',
        'full-home'
      ],
      default: 'full-home',
      index: true
    },
    beforeImageUrl: { type: String, required: true },
    afterImageUrl: { type: String, required: true },
    galleryImages: [{ type: String }],
    clientName: { type: String, required: true, trim: true },
    testimonialText: { type: String, required: true },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    featured: { type: Boolean, default: false, index: true },
    isDeleted: { type: Boolean, default: false, index: true }
  },
  {
    timestamps: true
  }
);

ProjectSchema.index({ isDeleted: 1, featured: 1, createdAt: -1 });

export const Project: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);
