import { IsInt, Min, Validate } from 'class-validator';
import { ExistsValidator } from 'src/shared/validators/exists.validator';
import { SubmissionService } from '../submission.service';

export class GetSubmissionByIdDto {
  @IsInt()
  @Min(1)
  @Validate(ExistsValidator, [{ service: SubmissionService }])
  id: number;
}
