import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { UserService } from 'src/modules/user/user.service';
import { UserRoleService } from 'src/modules/user-role/user-role.service';
import { TokenService } from 'src/shared/services/token/token.service';
import { UserRoleEnum } from 'src/shared/enums/user-role';
import { AuthUserResponseDto } from './dtos-response/auth-user-response-dto';
import { UserEntity } from 'src/shared/entities/user.entity';
import { Response } from 'express';
import { ONE_DAY } from 'src/shared/constants/time-constants';
import { RegisterDto } from './dtos-request/register.dto';
import { LoginDto } from './dtos-request/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly userRoleService: UserRoleService,
    private readonly tokenService: TokenService,
  ) {}

  setTokensToCookie(
    res: Response<any, Record<string, any>>,
    { refreshToken, accessToken }: Omit<AuthUserResponseDto, 'user'>,
  ) {
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      sameSite: 'none',
      secure: true,
      maxAge: ONE_DAY * 30,
    });

    res.cookie('accessToken', accessToken, {
      httpOnly: false,
      sameSite: 'none',
      secure: true,
      maxAge: 1000 * 60 * 30,
    });
  }

  async createTokens(
    user: UserEntity,
  ): Promise<Omit<AuthUserResponseDto, 'user'>> {
    const { id, createdAt } = user;
    const { refreshToken, accessToken } = this.tokenService.generateTokens({
      id,
      createdAt,
    });

    await this.userService.update({ id: user.id }, { refreshToken });

    return { refreshToken, accessToken };
  }

  async register(dto: RegisterDto): Promise<AuthUserResponseDto> {
    const existing = await this.userService.findOne({ email: dto.email });
    if (existing) throw new ConflictException('Email already in use');

    const teamRole = await this.userRoleService.findOne({
      role: UserRoleEnum.TEAM,
    });

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = this.userService.create({
      email: dto.email,
      password: hashedPassword,
      firstName: dto.firstName,
      lastName: dto.lastName,
      roles: [teamRole],
    });

    const savedUser = await this.userService.save(user);
    const tokens = await this.createTokens(savedUser);

    return { ...tokens, user: savedUser };
  }

  async login(dto: LoginDto): Promise<AuthUserResponseDto> {
    const user = await this.userService.findOne(
      { email: dto.email },
      {
        select: {
          id: true,
          email: true,
          password: true,
          firstName: true,
          lastName: true,
          createdAt: true,
        },
        relations: { roles: true },
      },
    );

    if (!user) throw new UnauthorizedException('User with this email not found');

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid) throw new UnauthorizedException('Wrong password');

    const tokens = await this.createTokens(user);
    return { ...tokens, user };
  }

  async getByRefreshToken(
    id: number,
    refreshToken: string,
  ): Promise<UserEntity> {
    return await this.userService.findOne({ id, refreshToken });
  }

  async refresh(oldRefreshToken: string): Promise<AuthUserResponseDto> {
    const { id } = this.tokenService.validateRefreshToken(oldRefreshToken);

    const user = await this.userService.findOne(
      { id, refreshToken: oldRefreshToken },
      { relations: { roles: true } },
    );

    if (!user) throw new NotFoundException('User not found');

    const tokens = this.tokenService.generateTokens({
      id,
      createdAt: user.createdAt,
    });

    await this.userService.update(
      { id: user.id, refreshToken: oldRefreshToken },
      { refreshToken: tokens.refreshToken },
    );

    return { ...tokens, user };
  }

  async logout(user: UserEntity): Promise<void> {
    await this.userService.update({ id: user.id }, { refreshToken: null });
  }
}
