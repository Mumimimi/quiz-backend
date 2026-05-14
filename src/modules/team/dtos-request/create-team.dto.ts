import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsInt, IsOptional, IsString, Min, Validate, ValidateNested } from 'class-validator';
import { ExistsValidator } from 'src/shared/validators/exists.validator';
import { TournamentService } from 'src/modules/tournament/tournament.service';
import { CreateTeamMemberDto } from './create-team-member.dto';

export class CreateTeamDto {
  @IsInt()
  @Min(1)
  @Validate(ExistsValidator, [{ service: TournamentService }])
  tournamentId: number;

  @IsString()
  name: string;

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

  @IsArray()
  @ArrayMinSize(2)
  @ValidateNested({ each: true })
  @Type(() => CreateTeamMemberDto)
  members: CreateTeamMemberDto[];
}
