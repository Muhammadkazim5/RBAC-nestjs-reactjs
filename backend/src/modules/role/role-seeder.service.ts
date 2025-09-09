import { Injectable, OnModuleInit } from '@nestjs/common';
import { RoleService } from './role.service';

@Injectable()
export class RoleSeederService implements OnModuleInit {
  constructor(private readonly roleService: RoleService) {}

  async onModuleInit() {
    await this.seedRoles();
  }

  private async seedRoles() {
    try {
      await this.roleService.seedRoles();
      console.log('Roles seeded successfully');
    } catch (error) {
      console.error('Error seeding roles:', error);
    }
  }
}
