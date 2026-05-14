import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JuryAssignmentEntity } from 'src/shared/entities/jury-assignment.entity';
import { EvaluationEntity } from 'src/shared/entities/evaluation.entity';
import { SubmissionEntity } from 'src/shared/entities/submission.entity';
import { UserEntity } from 'src/shared/entities/user.entity';
import { RoundEntity } from 'src/shared/entities/round.entity';
import { JuryAssignmentService } from './jury-assignment.service';
import { EvaluationService } from './evaluation.service';
import { JuryController } from './jury.controller';
import { EvaluationController } from './evaluation.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([JuryAssignmentEntity, EvaluationEntity, SubmissionEntity, UserEntity, RoundEntity]),
  ],
  controllers: [JuryController, EvaluationController],
  providers: [JuryAssignmentService, EvaluationService],
  exports: [JuryAssignmentService, EvaluationService],
})
export class JuryModule {}
