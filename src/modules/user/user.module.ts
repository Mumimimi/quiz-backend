import { Module } from '@nestjs/common';
import { UserController } from './contollers/user.controller';
import { UserService } from './user.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from 'src/shared/entities/user.entity';
import { UserRoleModule } from '../user-role/user.module';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity]), UserRoleModule],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
