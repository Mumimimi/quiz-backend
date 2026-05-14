import { IsDateString, IsInt, IsOptional, IsString, Min, Validate } from 'class-validator';
import { ExistsValidator } from 'src/shared/validators/exists.validator';
import { TournamentService } from '../tournament.service';

export class UpdateTournamentDto {
  @IsInt()
  @Min(1)
  @Validate(ExistsValidator, [{ service: TournamentService }])
  id: number;

  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  rules?: string;

  @IsDateString()
  @IsOptional()
  registrationStartDate?: string;

  @IsDateString()
  @IsOptional()
  registrationEndDate?: string;

  @IsDateString()
  @IsOptional()
  startDate?: string;

  @IsDateString()
  @IsOptional()
  endDate?: string;

  @IsInt()
  @Min(2)
  @IsOptional()
  maxTeamCapacity?: number;
}
