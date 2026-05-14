import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { TokenService } from '../services/token/token.service';
import { UserService } from 'src/modules/user/user.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private tokenService: TokenService,
    private readonly userService: UserService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();

    const accessToken = req?.cookies?.accessToken;

    if (!accessToken) throw new UnauthorizedException('Token is undefined');

    try {
      const { id } = this.tokenService.validateAccessToken(accessToken);

      if (!id) throw new Error();

      const user = await this.userService.findOne(
        { id },
        {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            createdAt: true,
          },
          relations: { roles: true },
        },
      );

      if (!user) throw new UnauthorizedException('User not found');

      req.user = user;
      req.userRoles = user.roles ?? [];

      return true;
    } catch (err) {
      throw new UnauthorizedException('Invalid token');
    }
  }
}
