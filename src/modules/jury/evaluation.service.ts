import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EvaluationEntity } from 'src/shared/entities/evaluation.entity';
import { JuryAssignmentEntity } from 'src/shared/entities/jury-assignment.entity';
import { RoundEntity } from 'src/shared/entities/round.entity';
import { BasicService } from 'src/shared/services/basic.service';
import { RoundStatusEnum } from 'src/shared/enums/round-status';
import { CreateEvaluationDto } from './dtos-request/create-evaluation.dto';
import { UpdateEvaluationDto } from './dtos-request/update-evaluation.dto';

type ScoreFields = Pick<
  EvaluationEntity,
  | 'backendQuality'
  | 'databaseStructure'
  | 'frontendQuality'
  | 'requirementsCompletion'
  | 'functionality'
  | 'usability'
>;

function computeTotalScore(scores: ScoreFields): number {
  return (
    scores.backendQuality +
    scores.databaseStructure +
    scores.frontendQuality +
    scores.requirementsCompletion +
    scores.functionality +
    scores.usability
  ) / 6;
}

@Injectable()
export class EvaluationService extends BasicService<EvaluationEntity> {
  constructor(
    @InjectRepository(EvaluationEntity)
    repo: Repository<EvaluationEntity>,
    @InjectRepository(JuryAssignmentEntity)
    private readonly assignmentRepo: Repository<JuryAssignmentEntity>,
    @InjectRepository(RoundEntity)
    private readonly roundRepo: Repository<RoundEntity>,
  ) {
    super(repo, 'Evaluation');
  }

  async createEvaluation(dto: CreateEvaluationDto, userId: number): Promise<EvaluationEntity> {
    const assignment = await this.assignmentRepo.findOne({
      where: { id: dto.assignmentId },
      relations: { juryMember: true, round: true },
    });
    if (assignment.juryMember.id !== userId) {
      throw new ForbiddenException('This assignment is not yours');
    }

    if (assignment.round.status === RoundStatusEnum.EVALUATED) {
      throw new BadRequestException('Round is already evaluated');
    }

    const existing = await this.findOne({ assignment: { id: dto.assignmentId } } as any);
    if (existing) {
      throw new ConflictException('Evaluation already exists, use PATCH to update');
    }

    const { assignmentId, ...scores } = dto;
    const evaluation = this.create({
      ...scores,
      assignment: { id: assignmentId },
      totalScore: computeTotalScore(scores as ScoreFields),
      evaluatedAt: new Date(),
    });
    const saved = await this.save(evaluation);

    await this.tryAutoFinalize(assignment.round.id, assignment.round.status);

    return saved;
  }

  async updateEvaluation(dto: UpdateEvaluationDto, userId: number): Promise<EvaluationEntity> {
    const evaluation = await this.findOneById(dto.id, {
      relations: { assignment: { juryMember: true, round: true } },
    });
    if (evaluation.assignment.juryMember.id !== userId) {
      throw new ForbiddenException('This evaluation is not yours');
    }

    if (evaluation.assignment.round.status === RoundStatusEnum.EVALUATED) {
      throw new BadRequestException('Round is already evaluated, no modifications allowed');
    }

    const { id, ...updateData } = dto;
    Object.assign(evaluation, updateData);
    evaluation.totalScore = computeTotalScore(evaluation);
    evaluation.evaluatedAt = new Date();
    return this.save(evaluation);
  }

  getEvaluationsForSubmission(submissionId: number): Promise<EvaluationEntity[]> {
    return this.repo
      .createQueryBuilder('e')
      .innerJoinAndSelect('e.assignment', 'a')
      .innerJoin('a.submission', 'sub')
      .innerJoinAndSelect('a.juryMember', 'jm')
      .where('sub.id = :submissionId', { submissionId })
      .getMany();
  }

  private async tryAutoFinalize(roundId: number, currentStatus: RoundStatusEnum): Promise<void> {
    if (currentStatus !== RoundStatusEnum.SUBMISSION_CLOSED) return;

    const pendingCount = await this.assignmentRepo
      .createQueryBuilder('ja')
      .leftJoin('ja.evaluation', 'e')
      .innerJoin('ja.round', 'r')
      .where('r.id = :roundId', { roundId })
      .andWhere('e.id IS NULL')
      .getCount();

    if (pendingCount === 0) {
      await this.roundRepo.update({ id: roundId }, { status: RoundStatusEnum.EVALUATED });
    }
  }
}
