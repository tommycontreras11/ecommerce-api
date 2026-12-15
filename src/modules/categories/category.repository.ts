import { UpdateResult } from "typeorm";
import AppDataSource from "../../config/database.js";
import { CategoryEntity } from "../../database/entities/category.entity.js";
import { ICreateCategory, IUpdateCategory } from "./category.types.js";

const entity = AppDataSource.getRepository(CategoryEntity);

export const categoryRepository = {
  findAll(): Promise<CategoryEntity[]> {
    return entity.find();
  },
  findOneByUuid(uuid: string): Promise<CategoryEntity | null> {
    return entity.findOne({ relations: { parent: true }, where: { uuid } });
  },
  save(payload: ICreateCategory): Promise<CategoryEntity> {
    const category = entity.create({
      name: payload.name,
      ...(payload.description && { description: payload.description }),
      ...(payload.parent && { parent: payload.parent }),
    });

    return entity.save(category);
  },
  modify(
    category: CategoryEntity,
    payload: IUpdateCategory,
  ): Promise<CategoryEntity> {
    payload.name && (category.name = payload.name);
    payload.description && (category.description = payload.description);
    payload.parent && (category.parent = payload.parent);

    return entity.save(category);
  },
  delete(uuid: string): Promise<UpdateResult> {
    return entity.softDelete(uuid);
  },
};
