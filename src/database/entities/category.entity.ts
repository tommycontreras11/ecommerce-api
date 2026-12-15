import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from "typeorm";
import { BaseEntity } from "./base/base.entity.js";
import { ProductCategoryEntity } from "./product-category.entity.js";

@Entity({ name: "categories" })
export class CategoryEntity extends BaseEntity {
  @Column({ type: "varchar", length: 100 })
  name: string;

  @Column({ type: "varchar", length: 120, unique: true })
  slug: string;

  @Column({ type: "text", nullable: true })
  description: string;

  @Column({ type: "uuid", nullable: true })
  parent_id: string | null;

  @Column({ type: "bool", default: true })
  is_active: boolean;

  @ManyToOne(() => CategoryEntity, (category) => category.children, {
    nullable: true,
    onDelete: "SET NULL",
  })
  @JoinColumn({ name: "parent_id", referencedColumnName: "id" })
  parent: CategoryEntity | null;

  @OneToMany(() => CategoryEntity, (category) => category.parent)
  children: CategoryEntity[];

  @OneToMany(
    () => ProductCategoryEntity,
    (productCategory) => productCategory.category,
  )
  product_categories: ProductCategoryEntity[];
}
