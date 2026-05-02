import { Role } from '@shared/enums/role.enum';
import { UserStatus } from '@shared/enums/user-status.enum';

export class UserEntity {
  constructor(
    public readonly id: string,
    public email: string,
    public username: string,
    public passwordHash: string,
    public role: Role,
    public status: UserStatus,
    public readonly createdAt: Date,
    public updatedAt: Date,
  ) { }

  // --- Business Rules (Domain Logic) ---

  public isActive(): boolean {
    return this.status === UserStatus.ACTIVE;
  }

  public activate(): void {
    if (this.status === UserStatus.BANNED) {
      throw new Error('Cannot activate a banned user');
    }
    this.status = UserStatus.ACTIVE;
    this.updatedAt = new Date();
  }

  public deactivate(): void {
    this.status = UserStatus.INACTIVE;
    this.updatedAt = new Date();
  }

  public ban(): void {
    this.status = UserStatus.BANNED;
    this.updatedAt = new Date();
  }

  public changePassword(newPasswordHash: string): void {
    if (!this.isActive()) {
      throw new Error('Cannot change password for inactive/banned user');
    }
    this.passwordHash = newPasswordHash;
    this.updatedAt = new Date();
  }
}
