import { IsInt, Min, Validate } from 'class-validator';
import { ExistsValidator } from 'src/shared/validators/exists.validator';
import { TeamService } from '../team.service';

export class GetTeamByIdDto {
  @IsInt()
  @Min(1)
  @Validate(ExistsValidator, [{ service: TeamService }])
  id: number;
}
