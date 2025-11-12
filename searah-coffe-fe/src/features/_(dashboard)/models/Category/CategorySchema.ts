import { CategoryType } from "@/types/category.type";
import z from "zod";

export const CategorySchema = z.object({
  name: z.string().min(1, "Category name is required"),
  parent_id: z.number().optional(),
});

export type CategorySchemaType = z.infer<typeof CategorySchema>;

export interface CategoryResponseType {
  success: boolean;
  message: string;
  data: CategoryType[];
}
