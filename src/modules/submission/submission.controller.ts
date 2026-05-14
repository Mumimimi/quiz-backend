import {
  Body,
  Controller,
  ForbiddenException,
  Get,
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
import { SubmissionService } from './submission.service';
import { CreateSubmissionDto } from './dtos-request/create-submission.dto';
import { GetSubmissionsQueryDto } from './dtos-request/get-submissions-query.dto';
import { GetSubmissionByIdDto } from './dtos-request/get-submission-by-id.dto';

@Controller('submission')
@UseGuards(AuthGuard)
export class SubmissionController {
  constructor(private readonly submissionService: SubmissionService) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.TEAM])
  upsert(@Body() dto: CreateSubmissionDto, @ActiveUser() user: UserEntity) {
    return this.submissionService.upsertSubmission(dto, user.id);
  }

  @Get('all')
  @UseGuards(RolesGuard)
  @Roles([UserRoleEnum.ADMIN, UserRoleEnum.JURY])
  async findAll(@Query() query: GetSubmissionsQueryDto) {
    await this.submissionService.lockExpiredSubmissions(query.roundId);
    const where = query.roundId ? { round: { id: query.roundId } } : {};
    return this.submissionService.findAll(where, { relations: { team: true } });
  }

  @Get()
  async findOne(@Query() dto: GetSubmissionByIdDto, @ActiveUser() user: UserEntity) {
    const submission = await this.submissionService.findOneById(dto.id, {
      relations: { team: { captain: true }, round: true },
    });

    const isPrivileged = user.roles?.some(
      (r) => r.role === UserRoleEnum.ADMIN || r.role === UserRoleEnum.JURY,
    );
    if (!isPrivileged && submission.team.captain.id !== user.id) {
      throw new ForbiddenException('Access denied');
    }

    return this.submissionService.lockIfDeadlinePassed(submission);
  }
}
