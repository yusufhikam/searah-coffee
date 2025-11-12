import { CategoryResponseType, CategoryType } from "@/types/category.type";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

const CategoryPublicApi = {
  /**
   * * FETCHING PRIMARY CATEGORIES
   */
  async getPrimaryCategories(): Promise<CategoryType[]> {
    try {
      const res = await fetch(`${baseUrl}/categories/primary`, {
        cache: "force-cache",
      });

      const data: CategoryResponseType = await res.json();

      return data.data;
    } catch (e) {
      throw e;
    }
  },
};

export default CategoryPublicApi;
