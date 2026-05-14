import { IsInt, IsOptional, IsString, IsUrl, Min, Validate } from 'class-validator';
import { ExistsValidator } from 'src/shared/validators/exists.validator';
import { RoundService } from 'src/modules/round/round.service';

export class CreateSubmissionDto {
  @IsInt()
  @Min(1)
  @Validate(ExistsValidator, [{ service: RoundService }])
  roundId: number;

  @IsUrl()
  githubUrl: string;

  @IsUrl()
  videoDemoUrl: string;

  @IsUrl()
  @IsOptional()
  liveDemoUrl?: string;

  @IsString()
  @IsOptional()
  description?: string;
}
