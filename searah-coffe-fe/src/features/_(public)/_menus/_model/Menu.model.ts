import { buildQuery } from "@/lib/buildQuery";
import { baseUrl } from "@/lib/utils";
import { MenusType, ResponseProductPaginationType } from "@/types/product.type";

const menuApi = {
  async getMenus({
    params,
  }: {
    params: Record<string, string | number | undefined>;
  }): Promise<ResponseProductPaginationType<MenusType>["data"]> {
    const queryString = buildQuery({ params });
    try {
      const res = await fetch(
        `${baseUrl}/products/menus?${queryString.toString()}`,
        {
          next: {
            revalidate: 300, // 5 minutes
            tags: ["menus"],
          },
        },
      );

      const data: ResponseProductPaginationType<MenusType> = await res.json();

      return data.data;
    } catch (e) {
      throw e;
    }
  },
};

export default menuApi;
