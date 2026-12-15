import { Column, Entity, OneToMany } from "typeorm";
import { BaseEntity } from "./base/base.entity.js";
import { ProductCategoryEntity } from "./product-category.entity.js";
import { ProductImageEntity } from "./product-image.entity.js";

export enum ProductStatusEnum {
  DRAFT = "DRAFT",
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  ARCHIVED = "ARCHIVED",
}

@Entity({ name: "products" })
export class ProductEntity extends BaseEntity {
  @Column({ type: "varchar", length: 150 })
  name: string;

  @Column({ type: "varchar", length: 180, unique: true })
  slug: string;

  @Column({ type: "text", nullable: true })
  description: string;

  @Column({ type: "varchar", length: 100, unique: true })
  sku: string;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  price: string;

  @Column({ type: "decimal", precision: 12, scale: 2, nullable: true })
  compare_at_price: string;

  @Column({ type: "char", length: 3 })
  currency: string;

  @Column({ type: "bool", default: false })
  is_featured: boolean;

  @Column({
    type: "enum",
    enum: ProductStatusEnum,
    default: ProductStatusEnum.DRAFT,
  })
  status: ProductStatusEnum;

  @Column({ type: "timestamptz", nullable: true })
  published_at: Date;

  @OneToMany(
    () => ProductCategoryEntity,
    (productCategory) => productCategory.product,
  )
  product_categories: ProductCategoryEntity[];

  @OneToMany(() => ProductImageEntity, (productImage) => productImage.product)
  product_images: ProductImageEntity[];
}
