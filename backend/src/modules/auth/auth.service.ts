import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { RoleService } from '../role/role.service';
import { LoginDto, RegisterDto, AuthResponseDto } from './dto/auth.dto';
import { User } from '../user/entities/user.entity';
import { RoleName } from '../role/entities/role.entity';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private roleService: RoleService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.userService.findByEmail(email);
    
    if (user && user.isActive && await user.validatePassword(password)) {
      const { password: _, ...result } = user;
      return result;
    }
    return null;
  }

  async login(loginDto: LoginDto): Promise<AuthResponseDto> {
    const user = await this.validateUser(loginDto.email, loginDto.password);
    
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { 
      email: user.email, 
      sub: user.id,
      roles: user.roles?.map(role => role.name) || []
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        roles: user.roles?.map(role => ({
          id: role.id,
          name: role.name,
          description: role.description,
        })) || [],
      },
    };
  }

  async register(registerDto: RegisterDto): Promise<AuthResponseDto> {
    const existingUser = await this.userService.findByEmail(registerDto.email);
    
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Use provided roles or default to USER role
    let roleIds = registerDto.roleIds;
    if (!roleIds || roleIds.length === 0) {
      const userRole = await this.roleService.findByName(RoleName.USER);
      roleIds = [userRole.id];
    }

    const newUser = await this.userService.create({
      ...registerDto,
      roleIds,
    });

    const payload = { 
      email: newUser.email, 
      sub: newUser.id,
      roles: newUser.roles?.map(role => role.name) || []
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: newUser.id,
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        roles: newUser.roles?.map(role => ({
          id: role.id,
          name: role.name,
          description: role.description,
        })) || [],
      },
    };
  }

  async getProfile(userId: number): Promise<any> {
    return this.userService.findOne(userId);
  }
}
