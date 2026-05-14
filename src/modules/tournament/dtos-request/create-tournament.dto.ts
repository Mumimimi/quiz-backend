import { IsDateString, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateTournamentDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  rules?: string;

  @IsDateString()
  registrationStartDate: string;

  @IsDateString()
  registrationEndDate: string;

  @IsDateString()
  startDate: string;

  @IsDateString()
  @IsOptional()
  endDate?: string;

  @IsInt()
  @Min(2)
  @IsOptional()
  maxTeamCapacity?: number;
}
