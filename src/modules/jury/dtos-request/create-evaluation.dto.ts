import { IsInt, IsOptional, IsString, Max, Min, Validate } from 'class-validator';
import { ExistsValidator } from 'src/shared/validators/exists.validator';
import { JuryAssignmentService } from '../jury-assignment.service';

export class CreateEvaluationDto {
  @IsInt()
  @Min(1)
  @Validate(ExistsValidator, [{ service: JuryAssignmentService }])
  assignmentId: number;

  @IsInt()
  @Min(0)
  @Max(100)
  backendQuality: number;

  @IsInt()
  @Min(0)
  @Max(100)
  databaseStructure: number;

  @IsInt()
  @Min(0)
  @Max(100)
  frontendQuality: number;

  @IsInt()
  @Min(0)
  @Max(100)
  requirementsCompletion: number;

  @IsInt()
  @Min(0)
  @Max(100)
  functionality: number;

  @IsInt()
  @Min(0)
  @Max(100)
  usability: number;

  @IsString()
  @IsOptional()
  comment?: string;
}
