import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { BasicEntity } from './basic.entity';
import { TournamentEntity } from './tournament.entity';
import { RoundStatusEnum } from '../enums/round-status';
import { SubmissionEntity } from './submission.entity';

@Entity({ name: 'round' })
export class RoundEntity extends BasicEntity {
  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'text', nullable: true })
  technologyRequirements: string;

  @Column({ type: 'jsonb' })
  mustHaveCriteria: string[];

  @Column({ type: 'jsonb', nullable: true })
  referenceLinks: string[];

  @Column()
  startTime: Date;

  @Column()
  submissionDeadline: Date;

  @Column({
    type: 'enum',
    enum: RoundStatusEnum,
    default: RoundStatusEnum.DRAFT,
  })
  status: RoundStatusEnum;

  @ManyToOne(() => TournamentEntity, (tournament) => tournament.rounds, { onDelete: 'CASCADE' })
  tournament: TournamentEntity;

  @OneToMany(() => SubmissionEntity, (submission) => submission.round)
  submissions: SubmissionEntity[];
}
