// src/repositories/base.repository.ts
import {
  WhereOptions,
  FindOptions,
  ModelStatic,
  CreationAttributes,
  Transaction,
  UpdateOptions,
  Attributes,
} from "sequelize";
import { Model } from "sequelize-typescript";

export class BaseRepository<T extends Model> {
  protected model: ModelStatic<T>;

  constructor(model: ModelStatic<T>) {
    this.model = model;
  }

  async createData(
    data: CreationAttributes<T>,
    options: { transaction?: Transaction } = {}
  ): Promise<T> {
    console.log("Creating in model:", this.model.name);
    console.log("Data to insert:", data);
    return await this.model.create(data, options);
  }

  async findOneFromData(options: FindOptions): Promise<T | null> {
    return await this.model.findOne(options);
  }

  async findAllData(options?: FindOptions): Promise<T[]> {
    return await this.model.findAll(options);
  }

  async findByIdFromData(
    id: string,
    options?: { where?: WhereOptions, include?: FindOptions<Attributes<T>>["include"] }
  ): Promise<T | null> {
    return await this.model.findByPk(id, options);
  }

  async updateData(
    data: Partial<T>,
    options: UpdateOptions
  ): Promise<T[] | null> {
    const [count, updated] = await this.model.update(data, {
      where: options.where,
      returning: true,
    });
    return count === 0 ? null : updated;
  }

  async deleteData(where: WhereOptions): Promise<number> {
    return await this.model.destroy({ where });
  }

  async bulkDataCreate(
    data: Array<CreationAttributes<T>>,
    options: { transaction?: Transaction } = {}
  ): Promise<T[]> {
    return await this.model.bulkCreate(data, options);
  }

  async restoreData(where: WhereOptions): Promise<void> {
    return await this.model.restore({where});
  }
}
