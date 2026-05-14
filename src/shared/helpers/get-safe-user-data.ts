import { UserEntity } from '../entities/user.entity';

export const getSafeUserData = ({
  refreshToken,
  ...data
}: UserEntity): Omit<UserEntity, 'refreshToken'> => {
  return data;
};
