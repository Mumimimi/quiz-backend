import { UserRoleEnum } from '../enums/user-role';
import { BasicEntity } from './basic.entity';
import { Column, Entity, Index, ManyToMany } from 'typeorm';
import { UserEntity } from './user.entity';

@Entity({ name: 'user_role' })
export class UserRoleEntity extends BasicEntity {
  @Index({ unique: true })
  @Column({ unique: true })
  role: UserRoleEnum;

  @ManyToMany(() => UserEntity, (user) => user.roles)
  users: UserEntity[];
}
