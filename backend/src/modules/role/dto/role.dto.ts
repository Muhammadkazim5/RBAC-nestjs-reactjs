import { IsString, IsNotEmpty, IsOptional, IsEnum } from 'class-validator';
import { RoleName } from '../entities/role.entity';

export class CreateRoleDto {
  @IsEnum(RoleName)
  @IsNotEmpty()
  name: RoleName;

  @IsString()
  @IsOptional()
  description?: string;
}

export class UpdateRoleDto {
  @IsEnum(RoleName)
  @IsOptional()
  name?: RoleName;

  @IsString()
  @IsOptional()
  description?: string;
}

export class RoleResponseDto {
  id: number;
  name: RoleName;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}
