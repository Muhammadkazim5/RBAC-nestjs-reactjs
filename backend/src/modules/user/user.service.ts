import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import {
  CreateUserDto,
  UpdateUserDto,
  AssignRoleDto,
  UserResponseDto,
} from './dto/user.dto';
import { RoleService } from '../role/role.service';
import { plainToClass } from 'class-transformer';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private roleService: RoleService,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<UserResponseDto> {
    const existingUser = await this.userRepository.findOne({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    const user = this.userRepository.create(createUserDto);

    if (createUserDto.roleIds && createUserDto.roleIds.length > 0) {
      const roles = await this.roleService.findAll();
      const validRoles = roles.filter((role) =>
        createUserDto.roleIds!.includes(role.id),
      );
      user.roles = validRoles;
    }

    const savedUser = await this.userRepository.save(user);
    return this.mapToResponseDto(savedUser);
  }

  async findAll(): Promise<UserResponseDto[]> {
    const users = await this.userRepository.find({
      relations: ['roles'],
    });
    return users.map((user) => this.mapToResponseDto(user));
  }

  async findOne(id: number): Promise<UserResponseDto> {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: ['roles'],
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.mapToResponseDto(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { email },
      relations: ['roles'],
    });
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<UserResponseDto> {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: ['roles'],
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const existingUser = await this.userRepository.findOne({
        where: { email: updateUserDto.email },
      });

      if (existingUser) {
        throw new ConflictException('User with this email already exists');
      }
    }

    if (updateUserDto.roleIds) {
      const roles = await this.roleService.findAll();
      const validRoles = roles.filter((role) =>
        updateUserDto.roleIds!.includes(role.id),
      );
      user.roles = validRoles;
    }

    Object.assign(user, updateUserDto);
    const savedUser = await this.userRepository.save(user);
    return this.mapToResponseDto(savedUser);
  }

  async remove(id: number): Promise<void> {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.userRepository.remove(user);
  }

  async assignRoles(assignRoleDto: AssignRoleDto): Promise<UserResponseDto> {
    const user = await this.userRepository.findOne({
      where: { id: assignRoleDto.userId },
      relations: ['roles'],
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const roles = await this.roleService.findAll();
    const validRoles = roles.filter((role) =>
      assignRoleDto.roleIds.includes(role.id),
    );

    if (validRoles.length !== assignRoleDto.roleIds.length) {
      throw new BadRequestException('One or more roles not found');
    }

    user.roles = validRoles;
    const savedUser = await this.userRepository.save(user);
    return this.mapToResponseDto(savedUser);
  }

  async removeRoles(userId: number, roleIds: number[]): Promise<UserResponseDto> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: ['roles'],
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    user.roles = user.roles.filter((role) => !roleIds.includes(role.id));
    const savedUser = await this.userRepository.save(user);
    return this.mapToResponseDto(savedUser);
  }

  private mapToResponseDto(user: User): UserResponseDto {
    const userData = {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      isActive: user.isActive,
      roles:
        user.roles?.map((role) => ({
          id: role.id,
          name: role.name,
          description: role.description,
        })) || [],
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    return plainToClass(UserResponseDto, userData, {
      excludeExtraneousValues: true,
    });
  }
}
