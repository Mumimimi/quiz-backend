import type { CanActivate, ExecutionContext } from '@nestjs/common'
import { Injectable, UnauthorizedException } from '@nestjs/common'

import { TokenService } from '../services/token/token.service'
import { AuthService } from 'src/modules/auth/auth.service'

@Injectable()
export class RefreshTokenGuard implements CanActivate {
  constructor(
    private readonly tokenService: TokenService,
    private readonly authService: AuthService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest()
    const response = context.switchToHttp().getResponse()

    const refreshToken = request?.cookies?.refreshToken

    if (!refreshToken) throw new UnauthorizedException('Token is undefined')

    try {
      const userData = this.tokenService.validateRefreshToken(refreshToken)
      const user = await this.authService.getByRefreshToken(
        userData.id,
        refreshToken,
      )

      if (!user) throw new Error()
    } catch (error) {
      response.clearCookie('refreshToken', {
        httpOnly: true,
        sameSite: 'none',
        secure: true,
      })

      response.clearCookie('accessToken', {
        httpOnly: false,
        sameSite: 'none',
        secure: true,
      })

      throw new UnauthorizedException('invalid RefreshToken')
    }

    return true
  }
}
