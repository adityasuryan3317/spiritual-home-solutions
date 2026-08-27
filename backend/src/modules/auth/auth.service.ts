import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { User, IUser } from '../users/user.model.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../../utils/jwt.js';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  user: {
    _id: string;
    name: string;
    email: string;
    role: string;
  };
}

function preHashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export class AuthService {
  static async login(email: string, candidatePass: string): Promise<AuthTokens> {
    const user = await User.findOne({ email, isDeleted: false }).select('+password +lockUntil +loginAttempts');

    if (!user) {
      const err = new Error('Invalid email or password') as Error & { statusCode?: number; code?: string };
      err.statusCode = 401;
      err.code = 'INVALID_CREDENTIALS';
      throw err;
    }

    if (user.isLocked()) {
      const remainingMin = Math.ceil(((user.lockUntil?.getTime() || 0) - Date.now()) / (60 * 1000));
      const err = new Error(`Account is locked. Try again in ${remainingMin} minutes`) as Error & { statusCode?: number; code?: string };
      err.statusCode = 403;
      err.code = 'ACCOUNT_LOCKED';
      throw err;
    }

    const isMatch = await user.comparePassword(candidatePass);
    if (!isMatch) {
      await user.incLoginAttempts();
      const err = new Error('Invalid email or password') as Error & { statusCode?: number; code?: string };
      err.statusCode = 401;
      err.code = 'INVALID_CREDENTIALS';
      throw err;
    }

    // Reset login attempts on success
    await user.resetLoginAttempts();

    const accessToken = signAccessToken({ userId: user._id.toString(), role: user.role });
    const refreshToken = signRefreshToken({ userId: user._id.toString() });

    // Pre-hash with SHA-256 to prevent bcrypt 72-byte truncation
    const hashedRefresh = await bcrypt.hash(preHashToken(refreshToken), 10);
    await User.findByIdAndUpdate(user._id, {
      refreshToken: hashedRefresh,
      loginAttempts: 0,
      lockUntil: null
    });

    return {
      accessToken,
      refreshToken,
      user: {
        _id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
      }
    };
  }

  static async refresh(token: string): Promise<{ accessToken: string; refreshToken: string; user: IUser }> {
    let decoded: { userId: string };
    try {
      decoded = verifyRefreshToken(token);
    } catch {
      const err = new Error('Invalid or expired refresh token') as Error & { statusCode?: number; code?: string };
      err.statusCode = 401;
      err.code = 'REFRESH_TOKEN_INVALID';
      throw err;
    }

    const user = await User.findOne({ _id: decoded.userId, isDeleted: false }).select('+refreshToken');
    if (!user || !user.refreshToken) {
      const err = new Error('Refresh token revoked or session not found') as Error & { statusCode?: number; code?: string };
      err.statusCode = 401;
      err.code = 'REFRESH_TOKEN_INVALID';
      throw err;
    }

    // Verify token match with stored hash using SHA-256 pre-hash
    const isTokenValid = await bcrypt.compare(preHashToken(token), user.refreshToken);
    if (!isTokenValid) {
      // Possible token reuse breach: revoke session immediately
      await User.findByIdAndUpdate(user._id, { refreshToken: null });

      const err = new Error('Token reuse detected. Session terminated.') as Error & { statusCode?: number; code?: string };
      err.statusCode = 401;
      err.code = 'TOKEN_REUSE_DETECTED';
      throw err;
    }

    // Issue rotated tokens
    const newAccessToken = signAccessToken({ userId: user._id.toString(), role: user.role });
    const newRefreshToken = signRefreshToken({ userId: user._id.toString() });

    const hashedNewRefresh = await bcrypt.hash(preHashToken(newRefreshToken), 10);
    await User.findByIdAndUpdate(user._id, { refreshToken: hashedNewRefresh });

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
      user
    };
  }

  static async logout(userId: string): Promise<void> {
    await User.findByIdAndUpdate(userId, { refreshToken: null });
  }
}
