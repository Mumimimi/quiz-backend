import { Controller, Get, UseGuards } from '@nestjs/common';
import { UserRoleService } from './user-role.service';
import { UserRoleEntity } from 'src/shared/entities/user-role.entity';
import { AuthGuard } from 'src/shared/guards/auth.guard';
import { RolesGuard } from 'src/shared/guards/roles.guard';
import { Roles } from 'src/shared/decorators/roles.decorator';
import { allRoles } from 'src/shared/constants/all-roles';

@Controller('user-role')
@UseGuards(AuthGuard, RolesGuard)
export class UserRoleController {
  constructor(private readonly userRoleService: UserRoleService) {}

  @Get()
  @Roles(allRoles)
  async getAll(): Promise<UserRoleEntity[]> {
    return this.userRoleService.findAll({});
  }
}
