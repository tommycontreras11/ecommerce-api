import { CategoryEntity } from "../../database/entities/category.entity.js";

export interface ICreateCategory {
  name: string;
  description: string | null;
  parent: CategoryEntity | null;
}

export interface IUpdateCategory {
  name: string | null;
  description: string | null;
  parent: CategoryEntity | null;
}
