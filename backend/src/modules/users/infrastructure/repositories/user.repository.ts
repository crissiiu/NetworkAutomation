import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IUserRepository } from '@modules/users/domain/interfaces/user.repository.interface';
import { UserEntity } from '@modules/users/domain/entities/user.entity';
import { User, UserDocument } from '../schemas/user.schema';

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  private toDomain(doc: UserDocument): UserEntity {
    return new UserEntity(
      doc._id.toString(),
      doc.email,
      doc.username,
      doc.passwordHash,
      doc.role,
      doc.status,
      // @ts-ignore - mongoose timestamps
      doc.createdAt,
      // @ts-ignore - mongoose timestamps
      doc.updatedAt,
    );
  }

  async findById(id: string): Promise<UserEntity | null> {
    const doc = await this.userModel.findById(id).exec();
    return doc ? this.toDomain(doc) : null;
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const doc = await this.userModel.findOne({ email }).exec();
    return doc ? this.toDomain(doc) : null;
  }

  async findByUsername(username: string): Promise<UserEntity | null> {
    const doc = await this.userModel.findOne({ username }).exec();
    return doc ? this.toDomain(doc) : null;
  }

  async save(user: UserEntity): Promise<UserEntity> {
    const created = new this.userModel({
      email: user.email,
      username: user.username,
      passwordHash: user.passwordHash,
      role: user.role,
      status: user.status,
    });
    const doc = await created.save();
    return this.toDomain(doc);
  }

  async update(id: string, user: Partial<UserEntity>): Promise<UserEntity | null> {
    const doc = await this.userModel
      .findByIdAndUpdate(id, user, { new: true })
      .exec();
    return doc ? this.toDomain(doc) : null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.userModel.findByIdAndDelete(id).exec();
    return result !== null;
  }
}
