import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dataSourceOptions } from './config/typeorm.config';
import { configSchema } from './config/config.schema';
import { SharedModule } from './shared/shared.module';
import { UserModule } from './modules/user/user.module';
import { UserRoleModule } from './modules/user-role/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { TournamentModule } from './modules/tournament/tournament.module';
import { RoundModule } from './modules/round/round.module';
import { TeamModule } from './modules/team/team.module';
import { SubmissionModule } from './modules/submission/submission.module';
import { JuryModule } from './modules/jury/jury.module';
import { LeaderboardModule } from './modules/leaderboard/leaderboard.module';
import { TokenModule } from './shared/services/token/token.module';

@Module({
  imports: [
    SharedModule,
    TokenModule,
    AuthModule,
    UserModule,
    UserRoleModule,
    TournamentModule,
    RoundModule,
    TeamModule,
    SubmissionModule,
    JuryModule,
    LeaderboardModule,
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: configSchema,
      validationOptions: {
        allowUnknown: true,
        abortEarly: true,
      },
    }),
    TypeOrmModule.forRoot({
      ...dataSourceOptions,
      migrations: [],
    }),
  ],
})
export class AppModule {}
