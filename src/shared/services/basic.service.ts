import { InternalServerErrorException, Logger } from '@nestjs/common';

const logger = new Logger('BasicService');
import {
  DeepPartial,
  FindOptionsWhere,
  Repository,
  FindManyOptions,
  FindOneOptions,
} from 'typeorm';
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';

export abstract class BasicService<Entity> {
  protected readonly repo: Repository<Entity>;
  protected readonly entityName: string;

  constructor(repository: Repository<Entity>, entityName?: string) {
    this.repo = repository;
    this.entityName = entityName || repository.metadata?.name || 'Entity';
  }

  // ---------- Core CRUD ----------
  create(data: DeepPartial<Entity>) {
    return this.repo.create(data);
  }

  async save(data: DeepPartial<Entity>) {
    return await this.repo.save(data).catch((e) => {
      logger.error(`SAVE ${this.entityName}`, e);
      throw new InternalServerErrorException(
        `DB error with SAVE ${this.entityName}`,
      );
    });
  }

  async saveFew(data: DeepPartial<Entity>[]) {
    return await this.repo.save(data).catch((e) => {
      throw new InternalServerErrorException(
        `DB error with SAVEFEW ${this.entityName}`,
      );
    });
  }

  async update(
    conditions: FindOptionsWhere<Entity>,
    updateData: QueryDeepPartialEntity<Entity>,
  ) {
    return await this.repo.update(conditions, updateData).catch(() => {
      throw new InternalServerErrorException(
        `DB error with UPDATE ${this.entityName}`,
      );
    });
  }

  async deleteById(id: number) {
    return await this.repo.delete(id).catch(() => {
      throw new InternalServerErrorException(
        `DB error with DELETE ${this.entityName}, ID:${id}`,
      );
    });
  }

  async softDeleteById(id: number) {
    return await this.repo.softDelete(id).catch(() => {
      throw new InternalServerErrorException(
        `DB error with SOFT DELETE ${this.entityName}, ID:${id}`,
      );
    });
  }

  async findAll<T extends Partial<Entity> = Entity>(
    where: FindOptionsWhere<Entity>,
    options: Omit<FindManyOptions<Entity>, 'where'> = {},
  ): Promise<T[]> {
    return (await this.repo.find({ ...options, where }).catch(() => {
      throw new InternalServerErrorException(
        `DB error with FINDING ALL ${this.entityName}`,
      );
    })) as unknown as Promise<T[]>;
  }

  async findOne<T extends Partial<Entity> = Entity>(
    where: FindOptionsWhere<Entity>,
    options: Omit<FindOneOptions<Entity>, 'where'> = {},
  ): Promise<T> {
    return (await this.repo.findOne({ ...options, where }).catch(() => {
      throw new InternalServerErrorException(
        `DB error with FIND ONE of ${this.entityName}`,
      );
    })) as unknown as Promise<T>;
  }

  async findOneById<T extends Partial<Entity> = Entity>(
    id: number,
    options: Omit<FindOneOptions<Entity>, 'where'> = {},
  ): Promise<T | null> {
    return this.repo
      .findOne({ where: { id } as any, ...options })
      .then((r) => r as unknown as T | null)
      .catch(() => {
        throw new InternalServerErrorException(
          `DB error with FIND BY ID ${this.entityName}`,
        );
      });
  }

  async count(options?: FindManyOptions<Entity>) {
    return await this.repo.count(options).catch(() => {
      throw new InternalServerErrorException(
        `DB error with count ${this.entityName}`,
      );
    });
  }

  // ---------- QueryBuilder Accessors ----------
  get manager() {
    return this.repo.manager;
  }

  createQueryBuilder(alias: string) {
    return this.repo.createQueryBuilder(alias);
  }
}
