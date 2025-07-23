// src/repositories/base.repository.ts
import { WhereOptions, FindOptions, ModelStatic, CreationAttributes } from "sequelize";
import { Model } from "sequelize-typescript";

export class BaseRepository<T extends Model> {
  protected model: ModelStatic<T>;

  constructor(model: ModelStatic<T>) {
    this.model = model;
  }

  async create(data: CreationAttributes<T>): Promise<T> {
    return await this.model.create(data);
  }

  async findById(id: string | number): Promise<T | null> {
    return await this.model.findByPk(id);
  }

  async findOne(where: WhereOptions): Promise<T | null> {
    return await this.model.findOne({ where });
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
