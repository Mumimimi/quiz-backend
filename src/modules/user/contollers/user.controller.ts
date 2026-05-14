import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { Roles } from 'src/shared/decorators/roles.decorator';
import { AuthGuard } from 'src/shared/guards/auth.guard';
import { RolesGuard } from 'src/shared/guards/roles.guard';
import { UserService } from '../user.service';
import { UserRoleService } from 'src/modules/user-role/user-role.service';
import { ActiveUser } from 'src/shared/decorators/active-user.decorator';
import { UserEntity } from 'src/shared/entities/user.entity';
import { getSafeUserData } from 'src/shared/helpers/get-safe-user-data';
import { allRoles } from 'src/shared/constants/all-roles';
import { UpdateMeDto } from '../dto-request/update-me.dto';

@Controller('user')
@UseGuards(AuthGuard, RolesGuard)
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly userRoleService: UserRoleService,
  ) {}

  @Get('me')
  @Roles(allRoles)
  async getMe(@ActiveUser() user: UserEntity): Promise<UserEntity> {
    return getSafeUserData(user);
  }

  @Patch('me')
  @Roles(allRoles)
  async updateMe(
    @ActiveUser() user: UserEntity,
    @Body() dto: UpdateMeDto,
  ): Promise<UserEntity> {
    const { roleId, ...fields } = dto;

    const updates: Partial<UserEntity> = { id: user.id, ...fields };

    if (roleId) {
      const roleEntity = await this.userRoleService.findOneById(roleId);
      updates.roles = [roleEntity];
    }

    await this.userService.save(updates);

    const updatedRoles = roleId
      ? updates.roles
      : user.roles;

    return getSafeUserData({ ...user, ...fields, roles: updatedRoles });
  }
}
