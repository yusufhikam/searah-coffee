import { useMutation } from "@tanstack/react-query";
import productApi from "../../models/Product/Product.model";
import { toast } from "sonner";
import {
  CreateProductSchemaType,
  UpdateProductSchemaType,
} from "../../models/Product/ProductSchema";

const useProductController = () => {
  /**
   * * MUTATION ADD PRODUCT
   */

  const { mutate: mutateCreateProduct, isPending: isPendingCreateProduct } =
    useMutation({
      mutationKey: ["addProduct"],
      mutationFn: async (payload: CreateProductSchemaType | FormData) =>
        await productApi.createProduct(payload),
      onSuccess: () => {
        toast.success("Product added successfully", {
          duration: 2500,
          position: "top-center",
          style: {
            background: "green/50",
            color: "green",
          },
          richColors: true,
        });
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (error: any) => {
        const err = error;
        toast.error(err.response.data.message, {
          duration: 2500,
          position: "top-center",
          style: {
            background: "salmon/50",
            color: "red",
          },
          richColors: true,
        });
      },
    });

  /**
   * * MUTATION UPDATE PRODUCT
   */

  const { mutate: mutateUpdateProduct, isPending: isPendingUpdateProduct } =
    useMutation({
      mutationKey: ["updateProduct"],
      mutationFn: async (data: {
        payload: UpdateProductSchemaType | FormData;
        id: number;
      }) => await productApi.updateProduct(data.payload, data.id),
      onSuccess: () => {
        toast.success("Product updated successfully", {
          duration: 2500,
          position: "top-center",
          style: {
            background: "green/50",
            color: "green",
          },
          richColors: true,
        });
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (error: any) => {
        const err = error;
        toast.error(err.response.data.message, {
          duration: 2500,
          position: "top-center",
          style: {
            background: "salmon/50",
            color: "red",
          },
          richColors: true,
        });
      },
    });

  /**
   * * MUTATION DELETE PRODUCT
   */
  const { mutate: mutateDeleteProduct, isPending: isPendingDeleteProduct } =
    useMutation({
      mutationKey: ["deleteProduct"],
      mutationFn: async (id: number) => await productApi.deleteProduct(id),
      onSuccess: () => {
        toast.success("Product deleted successfully", {
          duration: 2500,
          position: "top-center",
          style: {
            background: "green/50",
            color: "green",
          },
          richColors: true,
        });
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (error: any) => {
        const err = error;
        toast.error(err.response.data.message, {
          duration: 2500,
          position: "top-center",
          style: {
            background: "salmon/50",
            color: "red",
          },
          richColors: true,
        });
      },
    });

  return {
    mutateCreateProduct,
    isPendingCreateProduct,
    mutateDeleteProduct,
    isPendingDeleteProduct,
    mutateUpdateProduct,
    isPendingUpdateProduct,
  };
};

export default useProductController;
