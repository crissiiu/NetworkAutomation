import { Injectable } from '@nestjs/common';
import { CreateUserUseCase } from '@modules/users/application/use-cases/create-user.usecase';
import { RegisterDto } from '../dtos/register.dto';
import { Role } from '@shared/enums/role.enum';
import { UserEntity } from '@modules/users/domain/entities/user.entity';

@Injectable()
export class RegisterUseCase {
  constructor(private readonly createUserUseCase: CreateUserUseCase) {}

  async execute(dto: RegisterDto): Promise<UserEntity> {
    return this.createUserUseCase.execute({
      ...dto,
      role: Role.USER,
    });
  }
}
