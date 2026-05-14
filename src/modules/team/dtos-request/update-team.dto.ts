import { IsInt, IsOptional, IsString, Min, Validate } from 'class-validator';
import { ExistsValidator } from 'src/shared/validators/exists.validator';
import { TeamService } from '../team.service';

export class UpdateTeamDto {
  @IsInt()
  @Min(1)
  @Validate(ExistsValidator, [{ service: TeamService }])
  id: number;

  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  city?: string;

  @IsString()
  @IsOptional()
  school?: string;

  @IsString()
  @IsOptional()
  telegramHandle?: string;

  @IsString()
  @IsOptional()
  discordHandle?: string;
}
