import { User, IUser } from './user.model.js';

export class UserService {
  static async getProfile(userId: string): Promise<IUser> {
    const user = await User.findOne({ _id: userId, isDeleted: false });
    if (!user) {
      const err = new Error('User not found') as Error & { statusCode?: number; code?: string };
      err.statusCode = 404;
      err.code = 'NOT_FOUND';
      throw err;
    }
    return user;
  }
}
