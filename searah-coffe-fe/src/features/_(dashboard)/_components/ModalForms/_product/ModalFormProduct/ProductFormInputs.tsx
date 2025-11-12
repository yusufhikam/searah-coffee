import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import useCategoryController from "@/features/_(dashboard)/controllers/CategoryController/CategoryController";
import {
  CreateProductSchemaType,
  ProductType,
  UpdateProductSchemaType,
} from "@/features/_(dashboard)/models/Product/ProductSchema";
import { baseStorageUrl, cn } from "@/lib/utils";
import Image from "next/image";

import {
  Control,
  Controller,
  FieldErrors,
  UseFormRegister,
  UseFormSetValue,
} from "react-hook-form";

import UploadFileSvg from "../../../../../../../public/upload_file.svg";
import ProductImagesCarousel from "./ProductImagesCarousel";
type ProductFormInputsProps = {
  register: UseFormRegister<CreateProductSchemaType | UpdateProductSchemaType>;
  setValue: UseFormSetValue<CreateProductSchemaType | UpdateProductSchemaType>;
  errors: FieldErrors<CreateProductSchemaType | UpdateProductSchemaType>;
  control: Control<CreateProductSchemaType | UpdateProductSchemaType>;
  isEdit?: boolean;
  product?: ProductType | undefined;
  thumbnail: File | undefined;
  setThumbnail: React.Dispatch<React.SetStateAction<File | undefined>>;
};
function ProductFormInputs({
  register,
  setValue,
  errors,
  control,
  isEdit = false,
  product,
  thumbnail,
  setThumbnail,
}: ProductFormInputsProps) {
  const { categories } = useCategoryController();

  const thumbnailSrc =
    thumbnail !== undefined
      ? URL.createObjectURL(thumbnail)
      : isEdit
        ? `${baseStorageUrl}/${product?.thumbnail}`
        : UploadFileSvg;

  return (
    <>
      <div>
        <label htmlFor="name" className="font-semibold">
          Name
        </label>
        <Input
          {...register("name")}
          type="text"
          name="name"
          id="name"
          required
          placeholder="Enter the product name"
          className="mt-1"
        />

        <p className="text-red-500">{errors.name?.message}</p>
      </div>
      <div className="mt-4 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="w-full sm:w-1/2">
          <label htmlFor="category_id" className="font-semibold">
            Category
          </label>
          <Controller
            name="category_id"
            control={control}
            render={({ field }) => (
              <Select
                onValueChange={(value) => field.onChange(Number(value))}
                value={field.value?.toString() ?? ""}
              >
                <SelectTrigger className="mt-1 w-full">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>

                <SelectContent>
                  {categories?.data.map((ctg) => (
                    <SelectItem key={ctg.id} value={ctg.id.toString()}>
                      {ctg.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <p className="text-red-500">{errors.category_id?.message}</p>
        </div>
        <div className="w-full sm:w-1/2">
          <label htmlFor="price" className="font-semibold">
            Price
          </label>
          <div className="flex items-end">
            <div className="h-9 rounded-l border bg-zinc-200 px-3 py-1 text-zinc-400">
              IDR
            </div>
            <Input
              {...register("price", { valueAsNumber: true })}
              type="number"
              name="price"
              id="price"
              required
              placeholder="Enter the product price"
              className="mt-1 rounded-l-none"
            />
          </div>

          <p className="text-red-500">{errors.price?.message}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-col justify-between gap-4">
        <div className="">
          <h2 className="font-semibold">Thumbnail</h2>
          <label
            htmlFor="thumbnail"
            className="w-full cursor-pointer font-semibold"
          >
            <div className="group relative m-auto w-full overflow-hidden rounded-md bg-zinc-100">
              <div
                className={cn(
                  "absolute inset-0 z-[1] items-center justify-center bg-black/30 text-white opacity-0 group-hover:opacity-100",
                  isEdit ? "flex" : "hidden",
                )}
              >
                <h2>Replace Other Image</h2>
              </div>
              <Image
                src={thumbnailSrc}
                alt="product thumbnail"
                width={500}
                height={500}
                className={cn(
                  "m-auto aspect-[4/5] h-auto w-52 rounded bg-center object-center drop-shadow-2xl",
                  !isEdit && !thumbnail ? "" : "object-cover",
                )}
              />
            </div>
          </label>
          <Input
            {...register("thumbnail")}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                setThumbnail(file);
                setValue("thumbnail", file, { shouldValidate: true });
              }
            }}
            type="file"
            name="thumbnail"
            id="thumbnail"
            hidden
            placeholder="Enter the product thumbnail"
            className="mt-1"
          />
          <p className="text-red-500">
            {errors.thumbnail?.message?.toString()}
          </p>
        </div>
        <div className="">
          <label htmlFor="product_images" className="font-semibold">
            Product Images
          </label>
          {isEdit && product && product.product_images.length > 0 && (
            <ProductImagesCarousel productImages={product.product_images} />
          )}
          <Input
            {...register("product_images")}
            type="file"
            multiple
            name="product_images"
            id="product_images"
            placeholder="Enter the product images"
            className="mt-1"
          />
          <p className="text-red-500">
            {errors.product_images?.message?.toString()}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="description" className="font-semibold">
          Description
        </label>
        <Textarea
          {...register("description")}
          name="description"
          id="description"
          placeholder="Enter the product description here"
          className="mt-1"
        />

        <p className="text-red-500">{errors.description?.message}</p>
      </div>
    </>
  );
}

export default ProductFormInputs;
