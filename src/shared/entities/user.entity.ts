import { BasicEntity } from './basic.entity';
import { Column, Entity, JoinTable, ManyToMany } from 'typeorm';
import { UserRoleEntity } from './user-role.entity';

@Entity({ name: 'user' })
export class UserEntity extends BasicEntity {
  @Column({ unique: true })
  email: string;

  @Column({ select: false })
  password: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ nullable: true, select: false })
  refreshToken?: string;

  @ManyToMany(() => UserRoleEntity, (role) => role.users, { eager: false })
  @JoinTable({
    name: 'user_roles',
    joinColumn: { name: 'user_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'role_id', referencedColumnName: 'id' },
  })
  roles: UserRoleEntity[];
}
