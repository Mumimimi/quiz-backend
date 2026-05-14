import { IsEmail, IsString } from 'class-validator';

export class CreateTeamMemberDto {
  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsEmail()
  email: string;
}
