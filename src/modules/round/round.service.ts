import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RoundEntity } from 'src/shared/entities/round.entity';
import { JuryAssignmentEntity } from 'src/shared/entities/jury-assignment.entity';
import { BasicService } from 'src/shared/services/basic.service';
import { RoundStatusEnum } from 'src/shared/enums/round-status';

const STATUS_TRANSITIONS: Record<RoundStatusEnum, RoundStatusEnum | null> = {
  [RoundStatusEnum.DRAFT]: RoundStatusEnum.ACTIVE,
  [RoundStatusEnum.ACTIVE]: RoundStatusEnum.SUBMISSION_CLOSED,
  [RoundStatusEnum.SUBMISSION_CLOSED]: RoundStatusEnum.EVALUATED,
  [RoundStatusEnum.EVALUATED]: null,
};

@Injectable()
export class RoundService extends BasicService<RoundEntity> {
  constructor(
    @InjectRepository(RoundEntity)
    repo: Repository<RoundEntity>,
    @InjectRepository(JuryAssignmentEntity)
    private readonly assignmentRepo: Repository<JuryAssignmentEntity>,
  ) {
    super(repo, 'Round');
  }

  async updateStatus(id: number, newStatus: RoundStatusEnum): Promise<RoundEntity> {
    const round = await this.findOneById(id);
    const allowed = STATUS_TRANSITIONS[round.status];
    if (allowed !== newStatus) {
      throw new BadRequestException(
        `Cannot transition from ${round.status} to ${newStatus}`,
      );
    }

    round.status = newStatus;
    return this.save(round);
  }

  async finalizeRound(roundId: number): Promise<RoundEntity> {
    const round = await this.findOneById(roundId);
    if (round.status !== RoundStatusEnum.SUBMISSION_CLOSED) {
      throw new BadRequestException(
        `Round must be in SUBMISSION_CLOSED status to finalize, current: ${round.status}`,
      );
    }

    const unevaluatedCount = await this.assignmentRepo
      .createQueryBuilder('ja')
      .leftJoin('ja.evaluation', 'e')
      .innerJoin('ja.round', 'r')
      .where('r.id = :roundId', { roundId })
      .andWhere('e.id IS NULL')
      .getCount();

    if (unevaluatedCount > 0) {
      throw new BadRequestException(
        `Cannot finalize: ${unevaluatedCount} assignment(s) still pending evaluation`,
      );
    }

    round.status = RoundStatusEnum.EVALUATED;
    return this.save(round);
  }
}
