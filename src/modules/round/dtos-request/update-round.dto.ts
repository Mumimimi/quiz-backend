import { IsArray, IsDateString, IsInt, IsOptional, IsString, Min, Validate } from 'class-validator';
import { ExistsValidator } from 'src/shared/validators/exists.validator';
import { RoundService } from '../round.service';

export class UpdateRoundDto {
  @IsInt()
  @Min(1)
  @Validate(ExistsValidator, [{ service: RoundService }])
  id: number;

  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  technologyRequirements?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  mustHaveCriteria?: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  referenceLinks?: string[];

  @IsDateString()
  @IsOptional()
  startTime?: string;

  @IsDateString()
  @IsOptional()
  submissionDeadline?: string;
}
