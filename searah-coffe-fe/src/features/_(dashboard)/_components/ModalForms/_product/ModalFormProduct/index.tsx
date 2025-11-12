"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import useProductController from "@/features/_(dashboard)/controllers/ProductController/ProductController";
import {
  CreateProductSchema,
  CreateProductSchemaType,
  ProductType,
  UpdateProductSchema,
  UpdateProductSchemaType,
} from "@/features/_(dashboard)/models/Product/ProductSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { EditIcon, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import ProductFormInputs from "./ProductFormInputs";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

type Props = {
  product?: ProductType;
};

function ModalFormProduct({ product }: Props) {
  const isEdit = !!product?.id;
  const [open, setOpen] = useState(false);
  const [thumbnail, setThumbnail] = useState<File | undefined>(undefined);
  const router = useRouter();

  const {
    mutateCreateProduct,
    isPendingCreateProduct,
    mutateUpdateProduct,
    isPendingUpdateProduct,
  } = useProductController();

  const {
    register,
    control,
    formState: { errors },
    handleSubmit,
    reset,
    setValue,
  } = useForm<CreateProductSchemaType | UpdateProductSchemaType>({
    resolver: zodResolver(isEdit ? UpdateProductSchema : CreateProductSchema),
  });

  const onSubmit = (
    payload: CreateProductSchemaType | UpdateProductSchemaType,
  ) => {
    const formData = new FormData();

    formData.append("name", payload.name);
    formData.append("category_id", payload.category_id.toString());
    formData.append("description", payload.description);
    formData.append("price", payload.price.toString());
    // if formData must add field '_method'
    formData.append("_method", isEdit ? "PATCH" : "POST");

    if (thumbnail) {
      formData.append("thumbnail", thumbnail);
    }

    if (payload.product_images && payload.product_images.length > 0) {
      // convert to array from payload product_images
      Array.from(payload.product_images).forEach((file) => {
        // marked as file for each data
        formData.append("product_images[]", file as File);
      });
    }

    if (isEdit) {
      // mutate update product
      mutateUpdateProduct(
        { payload: formData, id: product.id },
        {
          onSuccess: () => {
            router.refresh();
            setOpen(false);
            reset();
          },
        },
      );
    } else {
      // mutate create product
      mutateCreateProduct(formData, {
        onSuccess: () => {
          router.refresh();
          setOpen(false);
          reset();
        },
      });
    }
  };

  // revoke preview thumbnail URL OBJECT
  useEffect(() => {
    if (!thumbnail) return;

    const url = URL.createObjectURL(thumbnail);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [thumbnail]);

  // reset form & modal conditions
  useEffect(() => {
    if (isEdit && product) {
      // ? better menggunakan reset() untuk set value misal dari data dinamis
      // daripada langsung defaultValues:{}
      // karena defaultValues tidak tau saat pertama kali muncul modal
      reset({
        name: product.name,
        category_id: product.category_id,
        description: product.description,
        price: product.price,
        thumbnail: product.thumbnail,
        product_images: product.product_images,
      });
    }

    if (!open) {
      setThumbnail(undefined);
      reset();
    }
  }, [product, open, reset, isEdit, thumbnail]);

  return (
    <Dialog open={open} onOpenChange={setOpen} key={product?.id ?? "create"}>
      <DialogTrigger asChild>
        <Button
          className={cn(
            "cursor-pointer",
            isEdit
              ? "bg-yellow-500 text-black hover:bg-yellow-600"
              : "hover:bg-searah-cream-500 mt-5",
          )}
        >
          {isEdit ? <EditIcon /> : "Add New Product"}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Edit" : "Add New"} Product{" "}
            {isEdit && (
              <span className="text-searah-cream-500">{product.name}</span>
            )}
          </DialogTitle>
          <DialogDescription>
            Please fill the form below to{" "}
            {isEdit
              ? "edit this product. Click update when you're done."
              : "add new product. Click save when you're done"}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          encType="multipart/form-data"
          className="max-h-[75vh] overflow-hidden overflow-y-scroll"
        >
          <ProductFormInputs
            register={register}
            setValue={setValue}
            errors={errors}
            control={control}
            isEdit={isEdit}
            product={product}
            thumbnail={thumbnail}
            setThumbnail={setThumbnail}
          />
          <DialogFooter className="mt-10 flex flex-col items-center gap-4 sm:mt-5 sm:flex-row">
            <DialogClose asChild>
              <Button
                type="button"
                variant={"destructive"}
                className={cn(
                  "order-last w-full cursor-pointer hover:bg-red-700 sm:order-first sm:w-20",
                  isPendingCreateProduct ||
                    (isPendingUpdateProduct &&
                      "animate-pulse cursor-not-allowed"),
                )}
              >
                Cancel
              </Button>
            </DialogClose>

            <Button
              type="submit"
              className={cn(
                "cursor-pointer bg-blue-500 hover:bg-blue-600",
                isPendingCreateProduct ||
                  (isPendingUpdateProduct
                    ? "animate-pulse cursor-wait sm:w-fit"
                    : "w-full sm:w-20"),
              )}
            >
              {isEdit ? (
                isPendingUpdateProduct ? (
                  <>
                    <Loader2 className="animate-spin" />
                    Updating...
                  </>
                ) : (
                  "Update"
                )
              ) : isPendingCreateProduct ? (
                <>
                  <Loader2 className="animate-spin" />
                  Creating...
                </>
              ) : (
                "Create"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default ModalFormProduct;
