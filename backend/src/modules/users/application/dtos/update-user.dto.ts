import { IsEmail, IsEnum, IsOptional, IsString } from 'class-validator';
import { Role } from '@shared/enums/role.enum';
import { UserStatus } from '@shared/enums/user-status.enum';

export class UpdateUserDto {
  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  username?: string;

  @IsEnum(Role)
  @IsOptional()
  role?: Role;

  @IsEnum(UserStatus)
  @IsOptional()
  status?: UserStatus;
}
