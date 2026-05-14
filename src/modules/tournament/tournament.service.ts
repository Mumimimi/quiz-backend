import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TournamentEntity } from 'src/shared/entities/tournament.entity';
import { BasicService } from 'src/shared/services/basic.service';
import { TournamentStatusEnum } from 'src/shared/enums/tournament-status';

const STATUS_TRANSITIONS: Record<TournamentStatusEnum, TournamentStatusEnum | null> = {
  [TournamentStatusEnum.DRAFT]: TournamentStatusEnum.REGISTRATION,
  [TournamentStatusEnum.REGISTRATION]: TournamentStatusEnum.RUNNING,
  [TournamentStatusEnum.RUNNING]: TournamentStatusEnum.FINISHED,
  [TournamentStatusEnum.FINISHED]: null,
};

@Injectable()
export class TournamentService extends BasicService<TournamentEntity> {
  constructor(
    @InjectRepository(TournamentEntity)
    repo: Repository<TournamentEntity>,
  ) {
    super(repo, 'Tournament');
  }

  async updateStatus(id: number, newStatus: TournamentStatusEnum): Promise<TournamentEntity> {
    const tournament = await this.findOneById(id);
    const allowed = STATUS_TRANSITIONS[tournament.status];
    if (allowed !== newStatus) {
      throw new BadRequestException(
        `Cannot transition from ${tournament.status} to ${newStatus}`,
      );
    }

    tournament.status = newStatus;
    return this.save(tournament);
  }
}
