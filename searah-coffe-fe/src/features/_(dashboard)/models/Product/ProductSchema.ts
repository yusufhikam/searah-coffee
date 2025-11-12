import { CategoryType } from "@/types/category.type";
import z from "zod";

const baseSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  category_id: z.number().min(1, "Category is required"),
  description: z.string().min(1, "Product description is required"),
  price: z.number().min(1, "Product price is required"),
  product_images: z
    .any()
    .transform((val) =>
      val instanceof FileList ? Array.from(val) : Array.isArray(val) ? val : [],
    )
    .refine(
      (files) =>
        !files ||
        files.every(
          (file: File) =>
            // ? string (URL) atau object { path: string }
            typeof file === "string" ||
            (typeof file === "object" && "path" in file) ||
            // ? file upload baru
            ["image/jpeg", "image/png", "image/webp"].includes(file.type),
        ),
      "Product images must be an image",
    )
    .optional(),
});

export const CreateProductSchema = baseSchema.extend({
  thumbnail: z
    .any()
    .refine((file) => !file || file.size > 0, "Product thumbnail is required")
    .refine(
      (file) =>
        !file ||
        typeof file === "string" ||
        (file instanceof File &&
          ["image/jpeg", "image/png", "image/webp"].includes(file.type)),
      "Product thumbnail must be an image",
    ),
});

export const UpdateProductSchema = baseSchema.extend({
  thumbnail: z
    .any()
    .optional()
    .refine(
      (file) =>
        !file ||
        typeof file === "string" ||
        (file instanceof File &&
          ["image/jpeg", "image/png", "image/webp"].includes(file.type)),
      "Product thumbnail must be an image",
    ),
});

export type CreateProductSchemaType = z.infer<typeof CreateProductSchema>;
export type UpdateProductSchemaType = z.infer<typeof UpdateProductSchema>;

export interface ProductResponseType {
  success: boolean;
  message: string;
  data: {
    current_page: number;
    data: ProductType[];
    per_page: number;
    last_page: number;
    total: number;
  };
}

export type ProductType = {
  id: number;
  name: string;
  slug: string;
  category_id: number;
  description: string;
  price: number;
  thumbnail: string;
  product_images: ProductImageType[];
  category: CategoryType;
};

export type ProductImageType = {
  id: number;
  product_id: number;
  path: string;
};
