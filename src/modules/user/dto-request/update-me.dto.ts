import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Min,
  Validate,
} from 'class-validator';
import { UserRoleService } from 'src/modules/user-role/user-role.service';
import { UserRoleEnum } from 'src/shared/enums/user-role';
import { ExistsValidator } from 'src/shared/validators/exists.validator';

export class UpdateMeDto {
  @IsString()
  @IsOptional()
  firstName?: string;

  @IsString()
  @IsOptional()
  lastName?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Validate(ExistsValidator, [{ service: UserRoleService }])
  roleId?: number;
}
