import { CategoryEntity } from "../../database/entities/category.entity.js";

export interface ICategory {
  uuid: string
  name: string
  slug: string
  description: string | null
  parent: ICategory | null
  is_active: boolean
}

export interface ICreateCategory {
  name: string;
  slug: string
  description?: string;
  parent: CategoryEntity | null;
}

export interface IUpdateCategory {
  name: string | null;
  slug: string | null
  description?: string;
  parent: CategoryEntity | null;
}
