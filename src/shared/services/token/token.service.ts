import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { GenerateTokensT } from 'src/modules/auth/types'
import { UserTokenDataT } from './types'

@Injectable()
export class TokenService {
  constructor(private readonly jwtService: JwtService) {}

  generateTokens<T extends object>(payload: T): GenerateTokensT {
    const accessToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_ACCESS_SECRET,
      expiresIn: '30m',
    })

    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: '30d',
      secret: process.env.JWT_REFRESH_SECRET,
    })

    return {
      accessToken,
      refreshToken,
    }
  }

  validateAccessToken(token: string): UserTokenDataT {
    return this.jwtService.verify(token, {
      secret: process.env.JWT_ACCESS_SECRET,
    })
  }

  validateRefreshToken(token: string): UserTokenDataT {
    return this.jwtService.verify(token, {
      secret: process.env.JWT_REFRESH_SECRET,
    })
  }
}
