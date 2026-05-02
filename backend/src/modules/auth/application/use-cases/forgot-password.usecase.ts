import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import type { IUserRepository } from '@modules/users/domain/interfaces/user.repository.interface';
import { USER_REPOSITORY_TOKEN } from '@modules/users/domain/interfaces/user.repository.interface';
import { ForgotPasswordDto } from '../dtos/forgot-password.dto';
import * as crypto from 'crypto';

@Injectable()
export class ForgotPasswordUseCase {
  constructor(
    @Inject(USER_REPOSITORY_TOKEN)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(dto: ForgotPasswordDto): Promise<{ message: string }> {
    const user = await this.userRepository.findByEmail(dto.email);
    if (!user) {
      // Don't reveal user existence for security reasons
      return { message: 'If that email is in our database, we will send a password reset link.' };
    }

    if (!user.isActive()) {
      throw new NotFoundException('Account is not active.');
    }

    // Generate a reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    
    // Mock sending email
    console.log(`[Mock Email] Reset token for ${user.email} is: ${resetToken}`);

    return { message: 'If that email is in our database, we will send a password reset link.' };
  }
}
