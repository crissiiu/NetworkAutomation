import { Injectable, Inject, NotFoundException, ConflictException } from '@nestjs/common';
import type { IUserRepository } from '@modules/users/domain/interfaces/user.repository.interface';
import { USER_REPOSITORY_TOKEN } from '@modules/users/domain/interfaces/user.repository.interface';
import { UserEntity } from '@modules/users/domain/entities/user.entity';
import { UpdateUserDto } from '../dtos/update-user.dto';

@Injectable()
export class UpdateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY_TOKEN)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(id: string, dto: UpdateUserDto): Promise<UserEntity> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    if (dto.email && dto.email !== user.email) {
      const existingEmail = await this.userRepository.findByEmail(dto.email);
      if (existingEmail) {
        throw new ConflictException('Email already in use');
      }
      user.email = dto.email;
    }

    if (dto.username && dto.username !== user.username) {
      const existingUsername = await this.userRepository.findByUsername(dto.username);
      if (existingUsername) {
        throw new ConflictException('Username already in use');
      }
      user.username = dto.username;
    }

    if (dto.role) {
      user.role = dto.role;
    }

    if (dto.status) {
      if (dto.status === 'ACTIVE' && !user.isActive()) {
        user.activate();
      } else if (dto.status === 'INACTIVE') {
        user.deactivate();
      } else if (dto.status === 'BANNED') {
        user.ban();
      }
    }

    const updatedUser = await this.userRepository.update(id, {
      email: user.email,
      username: user.username,
      role: user.role,
      status: user.status,
    });

    return updatedUser!;
  }
}
