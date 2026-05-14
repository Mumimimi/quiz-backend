import { IsInt, IsOptional, IsString, Max, Min, Validate } from 'class-validator';
import { ExistsValidator } from 'src/shared/validators/exists.validator';
import { EvaluationService } from '../evaluation.service';

export class UpdateEvaluationDto {
  @IsInt()
  @Min(1)
  @Validate(ExistsValidator, [{ service: EvaluationService }])
  id: number;

  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  backendQuality?: number;

  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  databaseStructure?: number;

  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  frontendQuality?: number;

  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  requirementsCompletion?: number;

  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  functionality?: number;

  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  usability?: number;

  @IsString()
  @IsOptional()
  comment?: string;
}
