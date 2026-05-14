import { IsInt, Min, Validate } from 'class-validator';
import { ExistsValidator } from 'src/shared/validators/exists.validator';
import { RoundService } from '../round.service';

export class DeleteRoundByIdDto {
  @IsInt()
  @Min(1)
  @Validate(ExistsValidator, [{ service: RoundService }])
  id: number;
}
