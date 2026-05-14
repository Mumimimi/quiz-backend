import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { UserRoleEnum } from '../enums/user-role'
import { Roles } from '../decorators/roles.decorator'
import { UserRoleEntity } from '../entities/user-role.entity'

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  async canActivate(ctx: ExecutionContext) {
    const request = ctx.switchToHttp().getRequest()
    const handler = ctx.getHandler()

    const userRoles = request.userRoles as UserRoleEntity[]

    const roles = this.reflector.get<UserRoleEnum[]>(Roles, handler)

    if (!userRoles) throw new UnauthorizedException('Authentication failed')
    const isAdmin = userRoles.find(({ role }) => role === UserRoleEnum.ADMIN)

    if (isAdmin) return true

    return userRoles.some(({ role }) => roles.includes(role))
  }
}
