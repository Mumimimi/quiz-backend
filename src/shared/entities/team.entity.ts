import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { BasicEntity } from './basic.entity';
import { TournamentEntity } from './tournament.entity';
import { UserEntity } from './user.entity';
import { TeamMemberEntity } from './team-member.entity';
import { SubmissionEntity } from './submission.entity';

@Entity({ name: 'team' })
export class TeamEntity extends BasicEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  city: string;

  @Column({ nullable: true })
  school: string;

  @Column({ nullable: true })
  telegramHandle: string;

  @Column({ nullable: true })
  discordHandle: string;

  @ManyToOne(() => TournamentEntity, (tournament) => tournament.teams, { onDelete: 'CASCADE' })
  tournament: TournamentEntity;

  @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
  captain: UserEntity;

  @OneToMany(() => TeamMemberEntity, (member) => member.team, { cascade: true })
  members: TeamMemberEntity[];

  @OneToMany(() => SubmissionEntity, (submission) => submission.team)
  submissions: SubmissionEntity[];
}
