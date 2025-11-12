import ApiClient from "@/lib/axios/apiClient";
import {
  CreateProductSchemaType,
  ProductResponseType,
  UpdateProductSchemaType,
} from "./ProductSchema";
import { buildQuery } from "@/lib/buildQuery";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

const productApi = {
  /**
   * * FETCHING ALL PRODUCTS
   * @param params
   * @returns
   */
  async getProductsWithParams({
    params,
  }: {
    params: Record<string, string | number | undefined>;
  }): Promise<ProductResponseType> {
    const queryString = buildQuery({ params: params });

    const res = await fetch(`${baseUrl}/products?${queryString.toString()}`, {
      cache: "no-cache",
    });

    const data: ProductResponseType = await res.json();

    return data;
  },

  /**
   * * CREATE A NEW PRODUCT
   */

  async createProduct(payload: CreateProductSchemaType | FormData) {
    try {
      const res = await ApiClient.post("/products", payload, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return res.data;
    } catch (e) {
      console.error(e);
      throw e;
    }
  },

  /**
   * * UPDATING A PRODUCT
   */
  async updateProduct(payload: UpdateProductSchemaType | FormData, id: number) {
    try {
      const res = await ApiClient.post(`/products/${id}`, payload, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return res.data;
    } catch (e) {
      console.error(e);
      throw e;
    }
  },

  /**
   * * DELETING PRODUCT
   */

  async deleteProduct(id: number) {
    const res = await ApiClient.delete(`/products/${id}`);

    return res.data;
  },
};

export default productApi;
