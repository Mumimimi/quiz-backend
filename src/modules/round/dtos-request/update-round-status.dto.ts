import { IsEnum, IsInt, Min, Validate } from 'class-validator';
import { RoundStatusEnum } from 'src/shared/enums/round-status';
import { ExistsValidator } from 'src/shared/validators/exists.validator';
import { RoundService } from '../round.service';

export class UpdateRoundStatusDto {
  @IsInt()
  @Min(1)
  @Validate(ExistsValidator, [{ service: RoundService }])
  id: number;

  @IsEnum(RoundStatusEnum)
  status: RoundStatusEnum;
}
