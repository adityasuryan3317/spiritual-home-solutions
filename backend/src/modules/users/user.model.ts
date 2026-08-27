import mongoose, { Schema, Document, Model } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  password?: string;
  role: 'admin' | 'superadmin';
  refreshToken?: string | null;
  loginAttempts: number;
  lockUntil?: Date | null;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidate: string): Promise<boolean>;
  isLocked(): boolean;
  incLoginAttempts(): Promise<void>;
  resetLoginAttempts(): Promise<void>;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true
    },
    password: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: ['admin', 'superadmin'],
      default: 'admin'
    },
    refreshToken: { type: String, select: false, default: null },
    loginAttempts: { type: Number, default: 0 },
    lockUntil: { type: Date, default: null },
    isDeleted: { type: Boolean, default: false, index: true }
  },
  {
    timestamps: true
  }
);

// Hash password before saving
UserSchema.pre<IUser>('save', async function () {
  if (!this.isModified('password') || !this.password) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compare password helper
UserSchema.methods.comparePassword = async function (candidate: string): Promise<boolean> {
  if (!this.password) return false;
  return bcrypt.compare(candidate, this.password);
};

// Check if account is locked
UserSchema.methods.isLocked = function (): boolean {
  return !!(this.lockUntil && this.lockUntil.getTime() > Date.now());
};

// Increment login attempts and lock if >= 5 attempts
UserSchema.methods.incLoginAttempts = async function (): Promise<void> {
  // If a previous lock has expired, restart at 1
  if (this.lockUntil && this.lockUntil.getTime() < Date.now()) {
    this.loginAttempts = 1;
    this.lockUntil = null;
    await this.save();
    return;
  }

  this.loginAttempts += 1;
  if (this.loginAttempts >= 5 && !this.isLocked()) {
    // Lock account for 15 minutes
    this.lockUntil = new Date(Date.now() + 15 * 60 * 1000);
  }
  await this.save();
};

// Reset login attempts on successful login
UserSchema.methods.resetLoginAttempts = async function (): Promise<void> {
  if (this.loginAttempts !== 0 || this.lockUntil !== null) {
    this.loginAttempts = 0;
    this.lockUntil = null;
    await this.save();
  }
};

export const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
