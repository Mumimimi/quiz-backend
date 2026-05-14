import { UserEntity } from 'src/shared/entities/user.entity'

export class AuthUserResponseDto {
  user: UserEntity
  accessToken: string
  refreshToken: string
}
