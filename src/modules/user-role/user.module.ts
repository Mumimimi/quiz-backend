import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { UserRoleService } from './user-role.service'
import { UserRoleController } from './user-role.controller'
import { UserRoleEntity } from 'src/shared/entities/user-role.entity'

@Module({
  imports: [TypeOrmModule.forFeature([UserRoleEntity])],
  controllers: [UserRoleController],
  providers: [UserRoleService],
  exports: [UserRoleService],
})
export class UserRoleModule {}
