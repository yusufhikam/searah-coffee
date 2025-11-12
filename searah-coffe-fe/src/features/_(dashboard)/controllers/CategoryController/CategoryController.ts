import { useMutation, useQuery } from "@tanstack/react-query";
import { CategorySchemaType } from "../../models/Category/CategorySchema";
import categoryApi from "../../models/Category/Category.model";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const useCategoryController = () => {
  /**
   * * Mutation Add Category
   */

  const router = useRouter();

  const { mutate: mutateAddCategory, isPending: isPendingAddCategory } =
    useMutation({
      mutationKey: ["addCategory"],
      mutationFn: async (payload: CategorySchemaType) =>
        await categoryApi.addCategory(payload),
      onError: (error) => {
        const err = error as Error;
        toast.error(err.message, {
          duration: 2500,
          position: "top-center",
          style: {
            background: "salmon/50",
            color: "#fff",
          },
          richColors: true,
        });
      },
      onSuccess: () => {
        toast.success("Category added successfully", {
          duration: 2500,
          position: "top-center",
          style: {
            background: "green/50",
            color: "green",
          },
          richColors: true,
        });

        router.refresh();
      },
    });

  /**
   * * Mutation Delete Category
   */

  const { mutate: mutateDeleteCategory, isPending: isPendingDeleteCategory } =
    useMutation({
      mutationKey: ["deleteCategory"],
      mutationFn: async (id: number) => await categoryApi.deleteCategory(id),
      onSuccess: () => {
        toast.success("Category deleted successfully", {
          duration: 2500,
          position: "top-center",
          style: {
            background: "green/50",
            color: "green",
          },
          richColors: true,
        });

        router.refresh();
      },
      onError: (error) => {
        const err = error as Error;

        toast.error(err.message, {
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
   * * Mutation Update Category
   */

  const { mutate: mutateUpdateCategory, isPending: isPendingUpdateCategory } =
    useMutation({
      mutationKey: ["updateCategory"],
      mutationFn: async ({
        payload,
        id,
      }: {
        payload: CategorySchemaType;
        id: number;
      }) => {
        await categoryApi.updateCategory(payload, id);
      },
      onSuccess: () => {
        toast.success("Category updated successfully", {
          duration: 2500,
          position: "top-center",
          style: {
            background: "green/50",
            color: "green",
          },
          richColors: true,
        });

        router.refresh();
      },
      onError: (error) => {
        const err = error as Error;

        toast.error(err.message, {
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
   * * GET DATA ALL CATEGORY WITH REACT QUERY
   *
   */

  const { data: categories, isLoading: isLoadingGetCategories } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => await categoryApi.getCategories(),
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  return {
    mutateAddCategory,
    isPendingAddCategory,
    mutateDeleteCategory,
    isPendingDeleteCategory,
    mutateUpdateCategory,
    isPendingUpdateCategory,
    categories,
    isLoadingGetCategories,
  };
};

export default useCategoryController;
