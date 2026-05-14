import { Column, Entity, ManyToOne } from 'typeorm';
import { BasicEntity } from './basic.entity';
import { TeamEntity } from './team.entity';

@Entity({ name: 'team_member' })
export class TeamMemberEntity extends BasicEntity {
  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  email: string;

  @ManyToOne(() => TeamEntity, (team) => team.members, { onDelete: 'CASCADE' })
  team: TeamEntity;
}
