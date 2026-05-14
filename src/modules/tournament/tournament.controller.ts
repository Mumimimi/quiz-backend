import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Not } from 'typeorm';
import { AuthGuard } from 'src/shared/guards/auth.guard';
import { RolesGuard } from 'src/shared/guards/roles.guard';
import { Roles } from 'src/shared/decorators/roles.decorator';
import { ActiveUser } from 'src/shared/decorators/active-user.decorator';
import { UserEntity } from 'src/shared/entities/user.entity';
import { UserRoleEnum } from 'src/shared/enums/user-role';
import { TournamentStatusEnum } from 'src/shared/enums/tournament-status';
import { TournamentService } from './tournament.service';
import { CreateTournamentDto } from './dtos-request/create-tournament.dto';
import { UpdateTournamentDto } from './dtos-request/update-tournament.dto';
import { UpdateTournamentStatusDto } from './dtos-request/update-tournament-status.dto';
import { GetTournamentByIdDto } from './dtos-request/get-tournament-by-id.dto';

@Controller('tournament')
@UseGuards(AuthGuard)
export class TournamentController {
  constructor(private readonly tournamentService: TournamentService) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.ADMIN])
  create(@Body() dto: CreateTournamentDto) {
    const tournament = this.tournamentService.create(dto);
    return this.tournamentService.save(tournament);
  }

  @Get('all')
  findAll(@ActiveUser() user: UserEntity) {
    const isAdmin = user.roles.some((r) => r.role === UserRoleEnum.ADMIN);

    const where = isAdmin ? {} : { status: Not(TournamentStatusEnum.DRAFT) };

    return this.tournamentService.findAll(where);
  }

  @Get()
  findOne(@Query() dto: GetTournamentByIdDto) {
    return this.tournamentService.findOneById(dto.id);
  }

  @Patch()
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.ADMIN])
  async update(@Body() dto: UpdateTournamentDto) {
    const { id, ...updateData } = dto;
    const tournament = await this.tournamentService.findOneById(id);

    Object.assign(tournament, updateData);
    return this.tournamentService.save(tournament);
  }

  @Patch('status')
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.ADMIN])
  updateStatus(@Body() dto: UpdateTournamentStatusDto) {
    return this.tournamentService.updateStatus(dto.id, dto.status);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.ADMIN])
  delete(@Param() dto: GetTournamentByIdDto) {
    return this.tournamentService.softDeleteById(dto.id);
  }
}
