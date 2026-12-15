import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";
import { BaseEntity } from "./base/base.entity.js";
import { ProductEntity } from "./product.entity.js";

@Entity({ name: "product_images" })
export class ProductImageEntity extends BaseEntity {
  @Column({ type: "text" })
  image_url: string;

  @Column({ type: "varchar", length: 255, nullable: true })
  alt_text: string;

  @Column({ type: "int", default: 0 })
  sort_order: number;

  @Column({ type: "bool", default: false })
  is_primary: boolean;

  @Column({ type: "int" })
  product_id: number;

  @ManyToOne(() => ProductEntity, (product) => product.product_images, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "product_id", referencedColumnName: "id" })
  product: ProductEntity;
}
