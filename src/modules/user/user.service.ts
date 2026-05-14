import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from 'src/shared/entities/user.entity';
import { BasicService } from 'src/shared/services/basic.service';
import { Repository } from 'typeorm';
@Injectable()
export class UserService extends BasicService<UserEntity> {
  constructor(
    @InjectRepository(UserEntity)
    protected repository: Repository<UserEntity>,
  ) {
    super(repository);
  }
}
