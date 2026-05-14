import { IsInt, Min, Validate } from 'class-validator';
import { ExistsValidator } from 'src/shared/validators/exists.validator';
import { RoundService } from 'src/modules/round/round.service';

export class AssignJuryDto {
  @IsInt()
  @Min(1)
  @Validate(ExistsValidator, [{ service: RoundService }])
  roundId: number;
}
