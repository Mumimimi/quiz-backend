import * as Joi from 'joi';
import { EnvironmentEnum } from 'src/shared/enums/environment';

const PARAMS = {
  // general
  PORT: Joi.number().default(3000),
  TZ: Joi.string(),
  ENVIRONMENT: Joi.string()
    .valid(...Object.values(EnvironmentEnum))
    .default(EnvironmentEnum.LOCAL)
    .required(),
  FRONTEND_URL: Joi.string().required(),

  // database
  POSTGRES_HOST: Joi.string().default('localhost').required(),
  POSTGRES_PORT: Joi.number().required(),
  POSTGRES_DB: Joi.string().required(),
  POSTGRES_USER: Joi.string(),
  POSTGRES_PASSWORD: Joi.string(),
  DB_LOGGING_TOGGLE: Joi.string().default(false),

  // jwt
  JWT_REFRESH_SECRET: Joi.string().required(),
  JWT_ACCESS_SECRET: Joi.string().required(),
};

export const configSchema = Joi.object<typeof PARAMS>(PARAMS);
