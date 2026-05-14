import { IsArray, IsDateString, IsInt, IsOptional, IsString, Min, Validate } from 'class-validator';
import { ExistsValidator } from 'src/shared/validators/exists.validator';
import { TournamentService } from 'src/modules/tournament/tournament.service';

export class CreateRoundDto {
  @IsInt()
  @Min(1)
  @Validate(ExistsValidator, [{ service: TournamentService }])
  tournamentId: number;

  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  technologyRequirements?: string;

  @IsArray()
  @IsString({ each: true })
  mustHaveCriteria: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  referenceLinks?: string[];

  @IsDateString()
  startTime: string;

  @IsDateString()
  submissionDeadline: string;
}
