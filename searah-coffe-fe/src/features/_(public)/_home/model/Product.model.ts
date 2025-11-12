import {
  ResponseSignatureProductType,
  SignatureDrinksType,
} from "@/types/product.type";

const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

const ProductPublicApi = {
  /**
   * * FETCHING 3 SIGNATURE DRINKS
   */
  async getSignatureDrinks(): Promise<SignatureDrinksType[]> {
    try {
      const res = await fetch(`${baseURL}/products/signature-drinks`, {
        cache: "force-cache",
      });

      const data: ResponseSignatureProductType = await res.json();

      return data.data;
    } catch (e) {
      throw e;
    }
  },
};

export default ProductPublicApi;
