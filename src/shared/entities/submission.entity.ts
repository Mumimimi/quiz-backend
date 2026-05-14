import { Column, Entity, ManyToOne, OneToMany, Unique } from 'typeorm';
import { BasicEntity } from './basic.entity';
import { TeamEntity } from './team.entity';
import { RoundEntity } from './round.entity';
import { JuryAssignmentEntity } from './jury-assignment.entity';

@Entity({ name: 'submission' })
@Unique(['team', 'round'])
export class SubmissionEntity extends BasicEntity {
  @Column()
  githubUrl: string;

  @Column()
  videoDemoUrl: string;

  @Column({ nullable: true })
  liveDemoUrl: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column()
  submittedAt: Date;

  @Column({ default: false })
  isLocked: boolean;

  @ManyToOne(() => TeamEntity, (team) => team.submissions, { onDelete: 'CASCADE' })
  team: TeamEntity;

  @ManyToOne(() => RoundEntity, (round) => round.submissions, { onDelete: 'CASCADE' })
  round: RoundEntity;

  @OneToMany(() => JuryAssignmentEntity, (assignment) => assignment.submission)
  assignments: JuryAssignmentEntity[];
}
