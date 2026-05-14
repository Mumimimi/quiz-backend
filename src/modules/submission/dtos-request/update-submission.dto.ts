import { IsOptional, IsString, IsUrl } from 'class-validator';

export class UpdateSubmissionDto {
  @IsUrl()
  @IsOptional()
  githubUrl?: string;

  @IsUrl()
  @IsOptional()
  videoDemoUrl?: string;

  @IsUrl()
  @IsOptional()
  liveDemoUrl?: string;

  @IsString()
  @IsOptional()
  description?: string;
}
