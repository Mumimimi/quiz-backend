import { IsEnum, IsInt, Min, Validate } from 'class-validator';
import { TournamentStatusEnum } from 'src/shared/enums/tournament-status';
import { ExistsValidator } from 'src/shared/validators/exists.validator';
import { TournamentService } from '../tournament.service';

export class UpdateTournamentStatusDto {
  @IsInt()
  @Min(1)
  @Validate(ExistsValidator, [{ service: TournamentService }])
  id: number;

  @IsEnum(TournamentStatusEnum)
  status: TournamentStatusEnum;
}
