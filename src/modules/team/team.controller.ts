import {
  Body,
  Controller,
  Get,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from 'src/shared/guards/auth.guard';
import { RolesGuard } from 'src/shared/guards/roles.guard';
import { Roles } from 'src/shared/decorators/roles.decorator';
import { ActiveUser } from 'src/shared/decorators/active-user.decorator';
import { UserRoleEnum } from 'src/shared/enums/user-role';
import { UserEntity } from 'src/shared/entities/user.entity';
import { TeamService } from './team.service';
import { CreateTeamDto } from './dtos-request/create-team.dto';
import { UpdateTeamDto } from './dtos-request/update-team.dto';
import { GetTeamsQueryDto } from './dtos-request/get-teams-query.dto';
import { GetTeamByIdDto } from './dtos-request/get-team-by-id.dto';

@Controller('team')
@UseGuards(AuthGuard)
export class TeamController {
  constructor(private readonly teamService: TeamService) {}

  @Get()
  findOne(@Query() dto: GetTeamByIdDto) {
    return this.teamService.findOneById(dto.id, {
      relations: { members: true, captain: true },
    });
  }

  @Get('all')
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.ADMIN, UserRoleEnum.JURY])
  findAll(@Query() query: GetTeamsQueryDto) {
    const where = query.tournamentId
      ? { tournament: { id: query.tournamentId } }
      : {};
    return this.teamService.findAll(where);
  }

  @Post()
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.TEAM])
  create(@Body() dto: CreateTeamDto, @ActiveUser() user: UserEntity) {
    return this.teamService.createTeam(dto, user.id);
  }

  @Patch()
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.TEAM])
  update(@Body() dto: UpdateTeamDto, @ActiveUser() user: UserEntity) {
    return this.teamService.updateTeam(dto, user.id);
  }
}
