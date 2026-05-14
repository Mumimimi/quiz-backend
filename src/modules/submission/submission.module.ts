import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubmissionEntity } from 'src/shared/entities/submission.entity';
import { RoundModule } from 'src/modules/round/round.module';
import { TeamModule } from 'src/modules/team/team.module';
import { SubmissionService } from './submission.service';
import { SubmissionController } from './submission.controller';

@Module({
  imports: [TypeOrmModule.forFeature([SubmissionEntity]), RoundModule, TeamModule],
  controllers: [SubmissionController],
  providers: [SubmissionService],
  exports: [SubmissionService],
})
export class SubmissionModule {}
