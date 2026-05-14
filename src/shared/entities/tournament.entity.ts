import { Column, Entity, OneToMany } from 'typeorm';
import { BasicEntity } from './basic.entity';
import { TournamentStatusEnum } from '../enums/tournament-status';
import { RoundEntity } from './round.entity';
import { TeamEntity } from './team.entity';

@Entity({ name: 'tournament' })
export class TournamentEntity extends BasicEntity {
  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'text', nullable: true })
  rules: string;

  @Column()
  registrationStartDate: Date;

  @Column()
  registrationEndDate: Date;

  @Column()
  startDate: Date;

  @Column({ nullable: true })
  endDate: Date;

  @Column({ nullable: true })
  maxTeamCapacity: number;

  @Column({
    type: 'enum',
    enum: TournamentStatusEnum,
    default: TournamentStatusEnum.DRAFT,
  })
  status: TournamentStatusEnum;

  @OneToMany(() => RoundEntity, (round) => round.tournament)
  rounds: RoundEntity[];

  @OneToMany(() => TeamEntity, (team) => team.tournament)
  teams: TeamEntity[];
}
