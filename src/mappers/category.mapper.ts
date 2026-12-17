import { CategoryEntity } from "../database/entities/category.entity.js";
import { ICategory } from "../modules/categories/category.types.js";

export const categoryFormatted = (category: CategoryEntity): ICategory => {
  return {
    uuid: category.uuid,
    name: category.name,
    slug: category.slug,
    description: category?.description ?? null,
    is_active: category.is_active,
    parent: category.parent ? categoryFormatted(category.parent) : null,
  };
};

export const categoriesFormatted = (
  categories: CategoryEntity[],
): ICategory[] => categories.map(categoryFormatted);
