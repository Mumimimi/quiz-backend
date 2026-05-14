import { MigrationInterface, QueryRunner } from 'typeorm';
import { UserRoleEntity } from '../src/shared/entities/user-role.entity';
import { UserRoleEnum } from '../src/shared/enums/user-role';

export class SeedRoles1753565200000 implements MigrationInterface {
  name = 'SeedRoles1753565200000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.manager.save(UserRoleEntity, [
      { role: UserRoleEnum.ADMIN },
      { role: UserRoleEnum.JURY },
      { role: UserRoleEnum.TEAM },
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.manager.delete(UserRoleEntity, [
      { role: UserRoleEnum.ADMIN },
      { role: UserRoleEnum.JURY },
      { role: UserRoleEnum.TEAM },
    ]);
  }
}
