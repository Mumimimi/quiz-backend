import { Entity, ManyToOne, OneToOne, Unique } from 'typeorm';
import { BasicEntity } from './basic.entity';
import { UserEntity } from './user.entity';
import { SubmissionEntity } from './submission.entity';
import { RoundEntity } from './round.entity';
import { EvaluationEntity } from './evaluation.entity';

@Entity({ name: 'jury_assignment' })
@Unique(['juryMember', 'submission'])
export class JuryAssignmentEntity extends BasicEntity {
  @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
  juryMember: UserEntity;

  @ManyToOne(() => SubmissionEntity, (submission) => submission.assignments, { onDelete: 'CASCADE' })
  submission: SubmissionEntity;

  @ManyToOne(() => RoundEntity, { onDelete: 'CASCADE' })
  round: RoundEntity;

  @OneToOne(() => EvaluationEntity, (evaluation) => evaluation.assignment)
  evaluation: EvaluationEntity;
}
