import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/shared/guards/auth.guard';
import { RolesGuard } from 'src/shared/guards/roles.guard';
import { Roles } from 'src/shared/decorators/roles.decorator';
import { ActiveUser } from 'src/shared/decorators/active-user.decorator';
import { UserRoleEnum } from 'src/shared/enums/user-role';
import { UserEntity } from 'src/shared/entities/user.entity';
import { JuryAssignmentService } from './jury-assignment.service';
import { AssignJuryDto } from './dtos-request/assign-jury.dto';
import { GetMyAssignmentsQueryDto } from './dtos-request/get-my-assignments-query.dto';

@Controller('jury')
@UseGuards(AuthGuard)
export class JuryController {
  constructor(private readonly juryAssignmentService: JuryAssignmentService) {}

  @Post('assign')
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.ADMIN])
  assign(@Body() dto: AssignJuryDto) {
    return this.juryAssignmentService.assignJury(dto.roundId);
  }

  @Get('my-assignments')
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.JURY])
  getMyAssignments(
    @Query() query: GetMyAssignmentsQueryDto,
    @ActiveUser() user: UserEntity,
  ) {
    return this.juryAssignmentService.getMyAssignments(user.id, query.roundId);
  }
}
