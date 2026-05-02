import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import type { IUserRepository } from '@modules/users/domain/interfaces/user.repository.interface';
import { USER_REPOSITORY_TOKEN } from '@modules/users/domain/interfaces/user.repository.interface';
import { UserEntity } from '@modules/users/domain/entities/user.entity';

@Injectable()
export class GetUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY_TOKEN)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(id: string): Promise<UserEntity> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }
}
