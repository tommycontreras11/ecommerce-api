import {
  BaseEntity,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
} from "typeorm";
import { ProductEntity } from "./product.entity.js";
import { CategoryEntity } from "./category.entity.js";

@Entity({ name: "product_categories" })
export class ProductCategoryEntity extends BaseEntity {
  @PrimaryColumn({ type: "int" })
  product_id: number;

  @PrimaryColumn({ type: "int" })
  category_id: number;

  @ManyToOne(() => ProductEntity, (product) => product.product_categories, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "product_id", referencedColumnName: "id" })
  product: ProductEntity;

  @ManyToOne(() => CategoryEntity, (category) => category.product_categories, {
    onDelete: "RESTRICT",
  })
  @JoinColumn({ name: "category_id", referencedColumnName: "id" })
  category: CategoryEntity;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;
}
