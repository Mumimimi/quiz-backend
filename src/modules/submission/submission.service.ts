import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SubmissionEntity } from 'src/shared/entities/submission.entity';
import { BasicService } from 'src/shared/services/basic.service';
import { RoundService } from 'src/modules/round/round.service';
import { TeamService } from 'src/modules/team/team.service';
import { RoundStatusEnum } from 'src/shared/enums/round-status';
import { CreateSubmissionDto } from './dtos-request/create-submission.dto';

@Injectable()
export class SubmissionService extends BasicService<SubmissionEntity> {
  constructor(
    @InjectRepository(SubmissionEntity)
    repo: Repository<SubmissionEntity>,
    private readonly roundService: RoundService,
    private readonly teamService: TeamService,
  ) {
    super(repo, 'Submission');
  }

  async upsertSubmission(dto: CreateSubmissionDto, userId: number): Promise<SubmissionEntity> {
    const round = await this.roundService.findOneById(dto.roundId, {
      relations: { tournament: true },
    });

    if (round.status !== RoundStatusEnum.ACTIVE) {
      throw new BadRequestException('Submissions are only allowed when the round is ACTIVE');
    }

    if (new Date() >= round.submissionDeadline) {
      throw new BadRequestException('Submission deadline has passed');
    }

    const team = await this.teamService.findOne(
      { captain: { id: userId }, tournament: { id: round.tournament.id } } as any,
    );
    if (!team) {
      throw new ForbiddenException('You do not have a registered team in this tournament');
    }

    const existing = await this.findOne(
      { team: { id: team.id }, round: { id: dto.roundId } } as any,
    );

    if (existing) {
      if (existing.isLocked) {
        throw new ForbiddenException('Submission is locked and cannot be modified');
      }
      existing.githubUrl = dto.githubUrl;
      existing.videoDemoUrl = dto.videoDemoUrl;
      existing.liveDemoUrl = dto.liveDemoUrl ?? null;
      existing.description = dto.description ?? null;
      existing.submittedAt = new Date();
      return this.save(existing);
    }

    const { roundId, ...rest } = dto;
    const submission = this.create({
      ...rest,
      team: { id: team.id },
      round: { id: roundId },
      submittedAt: new Date(),
      isLocked: false,
    });
    return this.save(submission);
  }

  async lockIfDeadlinePassed(submission: SubmissionEntity): Promise<SubmissionEntity> {
    if (!submission.isLocked && new Date() >= submission.round.submissionDeadline) {
      submission.isLocked = true;
      return this.save(submission);
    }
    return submission;
  }

  async lockExpiredSubmissions(roundId?: number): Promise<void> {
    const params: (Date | number)[] = [new Date()];
    const roundFilter = roundId
      ? `AND id = $${params.push(roundId)}`
      : '';

    await this.repo.manager.query(
      `UPDATE "submission"
       SET "isLocked" = true
       WHERE "isLocked" = false
         AND "roundId" IN (
           SELECT id FROM "round"
           WHERE "submissionDeadline" < $1 ${roundFilter}
         )`,
      params,
    );
  }
}
