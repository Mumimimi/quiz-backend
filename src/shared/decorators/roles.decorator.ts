import { Reflector } from '@nestjs/core'
import { UserRoleEnum } from '../enums/user-role'

export const Roles = Reflector.createDecorator<UserRoleEnum[]>()
