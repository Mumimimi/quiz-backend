import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JuryAssignmentEntity } from 'src/shared/entities/jury-assignment.entity';
import { SubmissionEntity } from 'src/shared/entities/submission.entity';
import { UserEntity } from 'src/shared/entities/user.entity';
import { RoundEntity } from 'src/shared/entities/round.entity';
import { BasicService } from 'src/shared/services/basic.service';
import { UserRoleEnum } from 'src/shared/enums/user-role';
import { RoundStatusEnum } from 'src/shared/enums/round-status';

const ASSIGNMENTS_PER_SUBMISSION = 3;
const MAX_SUBMISSIONS_PER_JURY = 5;

function shuffleArray<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

@Injectable()
export class JuryAssignmentService extends BasicService<JuryAssignmentEntity> {
  constructor(
    @InjectRepository(JuryAssignmentEntity)
    repo: Repository<JuryAssignmentEntity>,
    @InjectRepository(SubmissionEntity)
    private readonly submissionRepo: Repository<SubmissionEntity>,
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
    @InjectRepository(RoundEntity)
    private readonly roundRepo: Repository<RoundEntity>,
  ) {
    super(repo, 'JuryAssignment');
  }

  async assignJury(roundId: number): Promise<{ created: number }> {
    const round = await this.roundRepo.findOneBy({ id: roundId });
    if (round.status !== RoundStatusEnum.SUBMISSION_CLOSED) {
      throw new BadRequestException(
        `Jury can only be assigned when round is SUBMISSION_CLOSED, current: ${round.status}`,
      );
    }

    const submissions = await this.submissionRepo.find({
      where: { round: { id: roundId } },
    });

    if (!submissions.length) {
      throw new BadRequestException('No submissions found for this round');
    }

    const juryUsers = await this.userRepo
      .createQueryBuilder('u')
      .innerJoin('u.roles', 'r')
      .where('r.role = :role', { role: UserRoleEnum.JURY })
      .getMany();

    if (juryUsers.length < 2) {
      throw new BadRequestException(
        'At least 2 jury members are required for assignment',
      );
    }

    const existingAssignments = await this.repo.find({
      where: { round: { id: roundId } },
      relations: { juryMember: true, submission: true },
    });
    const existingSet = new Set(
      existingAssignments.map((a) => `${a.juryMember.id}:${a.submission.id}`),
    );

    // Track per-jury assignment count to respect MAX_SUBMISSIONS_PER_JURY
    const juryCounts = new Map<number, number>(juryUsers.map((j) => [j.id, 0]));
    for (const a of existingAssignments) {
      juryCounts.set(
        a.juryMember.id,
        (juryCounts.get(a.juryMember.id) ?? 0) + 1,
      );
    }

    // Initial shuffle for randomness; sorting by count preserves fairness
    const shuffledJury = shuffleArray([...juryUsers]);

    const toCreate: {
      juryMember: { id: number };
      submission: { id: number };
      round: { id: number };
    }[] = [];

    for (const submission of submissions) {
      // Filter out: already assigned to this submission, or already at max load
      const available = shuffledJury
        .filter(
          (j) =>
            !existingSet.has(`${j.id}:${submission.id}`) &&
            (juryCounts.get(j.id) ?? 0) < MAX_SUBMISSIONS_PER_JURY,
        )
        // Least-loaded first (stable within the pre-shuffled order for tiebreaks)
        .sort(
          (a, b) => (juryCounts.get(a.id) ?? 0) - (juryCounts.get(b.id) ?? 0),
        );

      const count = Math.min(ASSIGNMENTS_PER_SUBMISSION, available.length);
      for (const juryMember of available.slice(0, count)) {
        const key = `${juryMember.id}:${submission.id}`;
        toCreate.push({
          juryMember: { id: juryMember.id },
          submission: { id: submission.id },
          round: { id: roundId },
        });
        existingSet.add(key);
        juryCounts.set(juryMember.id, (juryCounts.get(juryMember.id) ?? 0) + 1);
      }
    }

    if (toCreate.length > 0) {
      await this.saveFew(toCreate);
    }

    return { created: toCreate.length };
  }

  getMyAssignments(userId: number, roundId?: number) {
    const where: any = { juryMember: { id: userId } };

    if (roundId) where.round = { id: roundId };

    return this.findAll(where, {
      relations: { submission: { team: true }, round: true, evaluation: true },
    });
  }
}
