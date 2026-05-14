import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TeamEntity } from 'src/shared/entities/team.entity';
import { TeamMemberEntity } from 'src/shared/entities/team-member.entity';
import { TournamentEntity } from 'src/shared/entities/tournament.entity';
import { BasicService } from 'src/shared/services/basic.service';
import { TransactionService } from 'src/shared/services/transaction.service';
import { TournamentStatusEnum } from 'src/shared/enums/tournament-status';
import { CreateTeamDto } from './dtos-request/create-team.dto';
import { UpdateTeamDto } from './dtos-request/update-team.dto';

@Injectable()
export class TeamService extends BasicService<TeamEntity> {
  constructor(
    @InjectRepository(TeamEntity)
    repo: Repository<TeamEntity>,
    private readonly transactionService: TransactionService,
  ) {
    super(repo, 'Team');
  }

  async createTeam(dto: CreateTeamDto, captainId: number): Promise<TeamEntity> {
    return this.transactionService.useTransaction(async (qr) => {
      const tournament = await qr.manager.findOne(TournamentEntity, {
        where: { id: dto.tournamentId },
      });

      if (tournament.status !== TournamentStatusEnum.REGISTRATION) {
        throw new BadRequestException('Team registration is only allowed during REGISTRATION phase');
      }

      if (dto.members.length < 2) {
        throw new BadRequestException('Team must have at least 2 members');
      }

      if (tournament.maxTeamCapacity && dto.members.length > tournament.maxTeamCapacity) {
        throw new BadRequestException(
          `Team cannot have more than ${tournament.maxTeamCapacity} members`,
        );
      }

      const existingCaptainTeam = await qr.manager.findOne(TeamEntity, {
        where: { tournament: { id: dto.tournamentId }, captain: { id: captainId } },
      });
      if (existingCaptainTeam) {
        throw new ConflictException('You already have a team registered in this tournament');
      }

      const emails = dto.members.map((m) => m.email);
      const conflictingCount = await qr.manager
        .createQueryBuilder(TeamMemberEntity, 'tm')
        .innerJoin('tm.team', 't')
        .innerJoin('t.tournament', 'tournament')
        .where('tournament.id = :tid', { tid: dto.tournamentId })
        .andWhere('tm.email IN (:...emails)', { emails })
        .getCount();

      if (conflictingCount > 0) {
        throw new ConflictException(
          'One or more member emails are already registered in this tournament',
        );
      }

      const team = qr.manager.create(TeamEntity, {
        name: dto.name,
        city: dto.city,
        school: dto.school,
        telegramHandle: dto.telegramHandle,
        discordHandle: dto.discordHandle,
        tournament: { id: dto.tournamentId },
        captain: { id: captainId },
      });
      const savedTeam = await qr.manager.save(TeamEntity, team);

      const members = dto.members.map((m) =>
        qr.manager.create(TeamMemberEntity, { ...m, team: { id: savedTeam.id } }),
      );
      await qr.manager.save(TeamMemberEntity, members);

      return savedTeam;
    });
  }

  async updateTeam(dto: UpdateTeamDto, requestingUserId: number): Promise<TeamEntity> {
    const team = await this.findOne(
      { id: dto.id } as any,
      { relations: { captain: true, tournament: true } },
    );

    if (team.captain.id !== requestingUserId) {
      throw new ForbiddenException('Only the captain can update the team');
    }

    if (team.tournament.status !== TournamentStatusEnum.REGISTRATION) {
      throw new BadRequestException('Team can only be updated during REGISTRATION phase');
    }

    const { id, ...updateData } = dto;
    Object.assign(team, updateData);
    return this.save(team);
  }
}
