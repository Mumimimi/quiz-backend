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
import { RoundStatusEnum } from 'src/shared/enums/round-status';
import { RoundService } from './round.service';
import { CreateRoundDto } from './dtos-request/create-round.dto';
import { UpdateRoundDto } from './dtos-request/update-round.dto';
import { UpdateRoundStatusDto } from './dtos-request/update-round-status.dto';
import { GetRoundsQueryDto } from './dtos-request/get-rounds-query.dto';
import { FinalizeRoundDto } from './dtos-request/finalize-round.dto';
import { GetRoundByIdDto } from './dtos-request/get-round-by-id.dto';
import { DeleteRoundByIdDto } from './dtos-request/delete-round-by-id.dto';

@Controller('round')
@UseGuards(AuthGuard)
export class RoundController {
  constructor(private readonly roundService: RoundService) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.ADMIN])
  create(@Body() dto: CreateRoundDto) {
    const { tournamentId, ...rest } = dto;
    const round = this.roundService.create({
      ...rest,
      tournament: { id: tournamentId },
    });
    return this.roundService.save(round);
  }

  @Get('all')
  findAll(@Query() query: GetRoundsQueryDto, @ActiveUser() user: UserEntity) {
    const isAdmin = user.roles.some((r) => r.role === UserRoleEnum.ADMIN);

    const where = {
      ...(query.tournamentId ? { tournament: { id: query.tournamentId } } : {}),
      ...(!isAdmin ? { status: Not(RoundStatusEnum.DRAFT) } : {}),
    };

    return this.roundService.findAll(where);
  }

  @Get()
  findOne(@Query() dto: GetRoundByIdDto) {
    return this.roundService.findOneById(dto.id);
  }

  @Patch()
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.ADMIN])
  async update(@Body() dto: UpdateRoundDto) {
    const { id, ...updateData } = dto;
    const round = await this.roundService.findOneById(id);
    Object.assign(round, updateData);
    return this.roundService.save(round);
  }

  @Patch('status')
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.ADMIN])
  updateStatus(@Body() dto: UpdateRoundStatusDto) {
    return this.roundService.updateStatus(dto.id, dto.status);
  }

  @Post('finalize')
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.ADMIN])
  finalize(@Body() dto: FinalizeRoundDto) {
    return this.roundService.finalizeRound(dto.roundId);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.ADMIN])
  delete(@Param() dto: DeleteRoundByIdDto) {
    return this.roundService.softDeleteById(dto.id);
  }
}
