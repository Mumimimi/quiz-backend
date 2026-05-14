import { Injectable } from '@nestjs/common'
import { Repository } from 'typeorm'

import { BasicService } from 'src/shared/services/basic.service'
import { UserRoleEntity } from 'src/shared/entities/user-role.entity'
import { InjectRepository } from '@nestjs/typeorm'

@Injectable()
export class UserRoleService extends BasicService<UserRoleEntity> {
  constructor(
    @InjectRepository(UserRoleEntity)
    protected repository: Repository<UserRoleEntity>,
  ) {
    super(repository)
  }
}
