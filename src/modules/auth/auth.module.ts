import { Module } from '@nestjs/common';
import { AuthController } from './controllers/auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserRoleEntity } from 'src/shared/entities/user-role.entity';
import { UserModule } from '../user/user.module';
import { AuthService } from './auth.service';
import { UserRoleService } from '../user-role/user-role.service';

@Module({
  imports: [
    UserModule,
    TypeOrmModule.forFeature([UserRoleEntity]),
  ],
  controllers: [AuthController],
  providers: [AuthService, UserRoleService],
  exports: [AuthService],
})
export class AuthModule {}
