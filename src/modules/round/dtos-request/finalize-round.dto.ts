import { IsInt, Min, Validate } from 'class-validator';
import { ExistsValidator } from 'src/shared/validators/exists.validator';
import { RoundService } from '../round.service';

export class FinalizeRoundDto {
  @IsInt()
  @Min(1)
  @Validate(ExistsValidator, [{ service: RoundService }])
  roundId: number;
}
