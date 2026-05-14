import { DataSource } from 'typeorm'
import { join } from 'path'
import * as dotenv from 'dotenv'

dotenv.config()

import { DataSourceOptions } from 'typeorm/data-source/DataSourceOptions'

const {
  POSTGRES_PORT,
  POSTGRES_HOST,
  POSTGRES_DB,
  POSTGRES_USER,
  POSTGRES_PASSWORD,
  DB_LOGGING_TOGGLE,
} = process.env

export const dataSourceOptions: DataSourceOptions = {
  port: parseInt(POSTGRES_PORT),
  host: POSTGRES_HOST,
  database: POSTGRES_DB,
  username: POSTGRES_USER,
  password: POSTGRES_PASSWORD,
  type: 'postgres',
  name: 'default',
  synchronize: false,
  migrationsRun: false,
  migrationsTableName: 'migrations_typeorm',
  entities: [join(__dirname, '../shared/entities/**/*.entity.{ts,js}')],
  migrations: [join(__dirname, '../../migrations/*.{ts,js}')],
  logging: DB_LOGGING_TOGGLE === 'true',
}
export const dbConnectionSource = new DataSource(dataSourceOptions)
