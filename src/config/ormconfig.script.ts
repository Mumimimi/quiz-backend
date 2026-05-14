import { DataSource } from 'typeorm'
import { join, resolve } from 'path'
import { readFileSync } from 'fs'
import * as dotenv from 'dotenv'
dotenv.config()

import { DataSourceOptions } from 'typeorm/data-source/DataSourceOptions'

const {
  POSTGRES_PORT,
  POSTGRES_HOST,
  POSTGRES_DB,
  POSTGRES_USER,
  POSTGRES_PASSWORD,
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
  entities: [join(__dirname, '../shared/entities/**/*.entity.{ts,js}')],
  migrations: [],
}
export const dbConnectionSource = new DataSource(dataSourceOptions)
