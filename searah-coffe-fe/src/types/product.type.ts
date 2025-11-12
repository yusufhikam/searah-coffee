import { CategoryType } from "./category.type";
import { ProductImageType } from "./productImage.type";

export interface ResponseProductPaginationType<T> {
  success: boolean;
  message: string;
  data: {
    current_page: number;
    data: T[];
    per_page: number;
    last_page: number;
    total: number;
  };
}

export interface ResponseSignatureProductType {
  success: boolean;
  message: string;
  data: SignatureDrinksType[];
}
export interface ProductType {
  id: number;
  name: string;
  description: string;
  price: number;
  thumbnail: string;
  product_images: ProductImageType[];
}

export interface MenusType extends ProductType {
  slug: string;
  category: CategoryType;
  // category: Pick<CategoryType, "id" | "name" | "slug" | "parent" | "parent_id">;
}

export type SignatureDrinksType = Pick<
  ProductType,
  "id" | "name" | "description" | "price" | "thumbnail"
>;
