// src/repositories/base.repository.ts
import {
  WhereOptions,
  FindOptions,
  ModelStatic,
  CreationAttributes,
  Transaction,
} from "sequelize";
import { Model } from "sequelize-typescript";

export class BaseRepository<T extends Model> {
  protected model: ModelStatic<T>;

  constructor(model: ModelStatic<T>) {
    this.model = model;
  }

  async create(
    data: CreationAttributes<T>,
    options: { transaction?: Transaction } = {}
  ): Promise<T> {
    return await this.model.create(data, options);
  }

  async findOne(options: FindOptions): Promise<T | null> {
    return await this.model.findOne(options);
  }

  async findAll(options?: FindOptions): Promise<T[]> {
    return await this.model.findAll(options);
  }

  async update(where: WhereOptions, data: Partial<T>): Promise<T[] | null> {
    const [_, updated] = await this.model.update(data, {
      where,
      returning: true,
    });
    return updated;
  }

  async delete(where: WhereOptions): Promise<number> {
    return await this.model.destroy({ where });
  }
}
