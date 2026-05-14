import { IsInt, Min, Validate } from 'class-validator';
import { ExistsValidator } from 'src/shared/validators/exists.validator';
import { TournamentService } from '../tournament.service';

export class GetTournamentByIdDto {
  @IsInt()
  @Min(1)
  @Validate(ExistsValidator, [{ service: TournamentService }])
  id: number;
}
