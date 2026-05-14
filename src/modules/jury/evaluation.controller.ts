import { Body, Controller, Get, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/shared/guards/auth.guard';
import { RolesGuard } from 'src/shared/guards/roles.guard';
import { Roles } from 'src/shared/decorators/roles.decorator';
import { ActiveUser } from 'src/shared/decorators/active-user.decorator';
import { UserRoleEnum } from 'src/shared/enums/user-role';
import { UserEntity } from 'src/shared/entities/user.entity';
import { EvaluationService } from './evaluation.service';
import { CreateEvaluationDto } from './dtos-request/create-evaluation.dto';
import { UpdateEvaluationDto } from './dtos-request/update-evaluation.dto';
import { GetEvaluationsQueryDto } from './dtos-request/get-evaluations-query.dto';

@Controller('evaluation')
@UseGuards(AuthGuard)
export class EvaluationController {
  constructor(private readonly evaluationService: EvaluationService) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.JURY])
  create(@Body() dto: CreateEvaluationDto, @ActiveUser() user: UserEntity) {
    return this.evaluationService.createEvaluation(dto, user.id);
  }

  @Patch()
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.JURY])
  update(@Body() dto: UpdateEvaluationDto, @ActiveUser() user: UserEntity) {
    return this.evaluationService.updateEvaluation(dto, user.id);
  }

  @Get()
  findBySubmission(@Query() query: GetEvaluationsQueryDto) {
    return this.evaluationService.getEvaluationsForSubmission(query.submissionId);
  }

  @Get('all')
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.ADMIN])
  findAll(@Query() query: GetEvaluationsQueryDto) {
    const where = query.submissionId
      ? this.evaluationService.getEvaluationsForSubmission(query.submissionId)
      : this.evaluationService.findAll({}, { relations: { assignment: true } });
    return where;
  }
}
