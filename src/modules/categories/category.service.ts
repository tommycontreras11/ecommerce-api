import { toSlug } from "../../common/utils/string.util.js";
import { CategoryEntity } from "../../database/entities/category.entity.js";
import { BadRequestException } from "../../exceptions/bad-request.exception.js";
import { ConflictException } from "../../exceptions/conflict.exception.js";
import { NotFoundException } from "../../exceptions/not-found.exception.js";
import {
  categoriesFormatted,
  categoryFormatted,
} from "../../mappers/category.mapper.js";
import { categoryRepository } from "./category.repository.js";
import { ICategory } from "./category.types.js";
import { CreateCategory, UpdateCategory } from "./category.validation.js";

const getValidSlug = async (data: string): Promise<string> => {
  const baseSlug = toSlug(data);
  let slug = baseSlug;
  let i = 2;

  while (await categoryRepository.findOneBySlug(slug)) {
    slug = `${baseSlug}-${i}`;
    i++;
  }

  return slug;
};

const validateParentHierarchy = async (
  category_uuid: string,
  current_parent: CategoryEntity,
): Promise<void> => {
  while (current_parent) {
    if (current_parent.uuid === category_uuid)
      throw new BadRequestException(
        "Circular category hierarchy is not allowed",
      );

    if (!current_parent.parent) break;

    current_parent = current_parent.parent;
  }
};

export const categoryService = {
  async getAll(): Promise<ICategory[]> {
    return categoriesFormatted(await categoryRepository.findAll());
  },
  async getByUuid(uuid: string): Promise<ICategory> {
    const category = await categoryRepository.findOneByUuid(uuid);

    if (!category) throw new NotFoundException("Category not found");

    return categoryFormatted(category);
  },
  async create(payload: CreateCategory): Promise<ICategory> {
    let foundParent: CategoryEntity | null = null;

    if (payload.parent_uuid) {
      foundParent = await categoryRepository.findOneByUuid(payload.parent_uuid);

      if (!foundParent)
        throw new NotFoundException("Parent category not found");

      if (foundParent.parent)
        throw new ConflictException(
          "A category already belongs to this parent",
        );
    }

    return categoryFormatted(
      await categoryRepository.save({
        ...payload,
        slug: await getValidSlug(payload.name),
        parent: foundParent,
      }),
    );
  },
  async update(uuid: string, payload: UpdateCategory): Promise<ICategory> {
    const category = await categoryRepository.findOneByUuid(uuid);

    if (!category) throw new NotFoundException("Category not found");

    let parent: CategoryEntity | null = null;

    if (payload.parent_uuid) {
      if (uuid === payload.parent_uuid)
        throw new BadRequestException("A category cannot be its own parent");

      parent = await categoryRepository.findOneByUuid(payload.parent_uuid);

      if (!parent) throw new NotFoundException("Parent category not found");

      await validateParentHierarchy(uuid, parent);
    }

    const slug = payload.name
      ? await getValidSlug(payload.name)
      : category.slug;

    return categoryFormatted(
      await categoryRepository.modify(category, {
        ...payload,
        slug,
        parent,
      }),
    );
  },
  async delete(uuid: string): Promise<{ message: string }> {
    const category = await categoryRepository.findOneByUuid(uuid);

    if (!category) throw new NotFoundException("Category not found");

    await categoryRepository.remove(uuid);

    return { message: "Category deleted successfully" };
  },
};
