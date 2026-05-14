import { Body, Controller, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard as CustomAuthGuard } from '../../../shared/guards/auth.guard';
import { Request, Response } from 'express';
import { UserEntity } from 'src/shared/entities/user.entity';
import { RefreshTokenGuard } from 'src/shared/guards/refresh-token.guard';
import { AuthService } from '../auth.service';
import { ActiveUser } from 'src/shared/decorators/active-user.decorator';
import { getSafeUserData } from 'src/shared/helpers/get-safe-user-data';
import { RegisterDto } from '../dtos-request/register.dto';
import { LoginDto } from '../dtos-request/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(
    @Body() dto: RegisterDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<UserEntity> {
    const { user, ...tokens } = await this.authService.register(dto);

    this.authService.setTokensToCookie(res, tokens);

    return getSafeUserData(user);
  }

  @Post('login')
  async login(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<UserEntity> {
    const { user, ...tokens } = await this.authService.login(dto);

    this.authService.setTokensToCookie(res, tokens);

    return getSafeUserData(user);
  }

  @Get('refresh-token')
  @UseGuards(RefreshTokenGuard)
  async refresh(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<UserEntity> {
    const { user, ...tokens } = await this.authService.refresh(
      req.cookies.refreshToken,
    );

    this.authService.setTokensToCookie(res, tokens);

    return getSafeUserData(user);
  }

  @Post('log-out')
  @UseGuards(CustomAuthGuard)
  async logout(
    @Res({ passthrough: true }) res: Response,
    @ActiveUser() user: UserEntity,
  ): Promise<void> {
    await this.authService.logout(user);

    res.clearCookie('refreshToken', {
      httpOnly: true,
      sameSite: 'none',
      secure: true,
    });

    res.clearCookie('accessToken', {
      httpOnly: false,
      sameSite: 'none',
      secure: true,
    });
  }
}
