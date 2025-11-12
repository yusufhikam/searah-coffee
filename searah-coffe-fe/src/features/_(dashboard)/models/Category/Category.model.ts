import ApiClient from "@/lib/axios/apiClient";
import { CategoryResponseType, CategorySchemaType } from "./CategorySchema";

const categoryApi = {
  /**
   * * FETCHING ALL CATEGORIES
   */

  async getCategories(): Promise<CategoryResponseType> {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/categories`, {
      cache: "force-cache",
    });

    const data = res.json();

    return data;
  },

  /**
   * * FETCHING ALL CATEGORIES WITH QUERY
   *
   */
  async getCategoriesWithQuery(params: {
    search?: string;
  }): Promise<CategoryResponseType> {
    const query = new URLSearchParams();

    if (params.search) query.set("search", params.search);

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    const res = await fetch(`${baseUrl}/categories?${query.toString()}`, {
      cache: "no-cache",
    });

    if (!res.ok) throw new Error("Failed to fetch categories");

    const data: CategoryResponseType = await res.json();
    return data;
  },

  /**
   * * ADDING CATEGORIES API
   */

  async addCategory(payload: CategorySchemaType) {
    const res = await ApiClient.post("/categories", payload);

    return res;
  },

  /**
   * * DELETING CATEGORY
   */

  async deleteCategory(id: number): Promise<CategoryResponseType> {
    const res = await ApiClient.delete(`/categories/${id}`);

    return res.data;
  },

  /**
   * * UPDATING CATEGORY
   */

  async updateCategory(
    payload: CategorySchemaType,
    id: number,
  ): Promise<CategoryResponseType> {
    const res = await ApiClient.patch(`/categories/${id}`, payload);

    return res.data;
  },
};

export default categoryApi;
