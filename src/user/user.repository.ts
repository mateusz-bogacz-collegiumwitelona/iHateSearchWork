import { Injectable } from '@nestjs/common';
import { User, UserDocument } from './user.schema.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

export interface AuthUser {
  id: string;
  username: string;
  email: string;
}

@Injectable()
export class UserRepository {
  constructor(
    @InjectModel(User.name) private readonly _userModel: Model<UserDocument>,
  ) {}

  private readonly _toAuthUser = (doc: UserDocument): AuthUser => ({
    id: doc._id.toString(),
    username: doc.username,
    email: doc.email,
  });

  async findById(id: string): Promise<AuthUser | null> {
    const doc = await this._userModel
      .findOne({ _id: id, deletedAt: null })
      .exec();
    return doc ? this._toAuthUser(doc) : null;
  }

  async findCredentials(
    login: string,
  ): Promise<{ user: AuthUser; passwordHash: string } | null> {
    const normalized = login.trim().toLowerCase();

    const doc = await this._userModel
      .findOne({
        deletedAt: null,
        $or: [{ username: normalized }, { email: normalized }],
      })
      .exec();

    if (!doc) return null;

    return {
      user: this._toAuthUser(doc),
      passwordHash: doc.password,
    };
  }
}
