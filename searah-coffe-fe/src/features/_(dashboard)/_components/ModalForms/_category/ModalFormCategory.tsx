"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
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

import { CategoryType } from "@/types/category.type";
import { SelectValue } from "@radix-ui/react-select";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CategorySchema,
  CategorySchemaType,
} from "@/features/_(dashboard)/models/Category/CategorySchema";
import useCategoryController from "@/features/_(dashboard)/controllers/CategoryController/CategoryController";
import { Edit, Loader2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { useQueryClient } from "@tanstack/react-query";

type Props = {
  //   categories: CategoryType[];
  categoriId?: CategoryType["id"];
};

function ModalFormCategory({ categoriId }: Props) {
  const isEdit = !!categoriId;
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const {
    mutateAddCategory,
    isPendingAddCategory,
    mutateUpdateCategory,
    isPendingUpdateCategory,
    categories,
  } = useCategoryController();

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm({
    resolver: zodResolver(CategorySchema),
  });

  const selectedCategory = useMemo(() => {
    if (!categories?.data.length || !categoriId) return null;

    if (open && isEdit) {
      return categories.data.find((ctg) => ctg.id === categoriId);
    }

    return null;
  }, [categories, categoriId, isEdit, open]);

  const onSubmit = (payload: CategorySchemaType) => {
    if (isEdit && selectedCategory) {
      mutateUpdateCategory(
        {
          payload,
          id: selectedCategory.id,
        },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["categories"] });
            setOpen(false);
          },
        },
      );
    } else {
      mutateAddCategory(payload, {
        onSuccess: () => setOpen(false),
      });
    }
  };

  useEffect(() => {
    /**
     * if isEdit truthy and selectedCategory is not null
     * reset(set Default Values) to selected category data
     * */
    if (isEdit && selectedCategory) {
      reset({
        name: selectedCategory.name,
        parent_id: selectedCategory.parent_id ?? undefined,
      });
    }

    /**
     * if modal is closed reset default values
     */
    if (!open) {
      reset({
        name: "",
        parent_id: undefined,
      });
    }
  }, [open, isEdit, selectedCategory, reset]);

  return (
    <Dialog open={open} onOpenChange={setOpen} key={categoriId ?? "create"}>
      <DialogTrigger asChild>
        <Button
          className={cn(
            "cursor-pointer uppercase",

            isEdit
              ? "basis-1/5 cursor-pointer bg-yellow-500 text-black hover:bg-yellow-600"
              : "hover:bg-searah-cream-500 mt-5 w-full bg-zinc-900 sm:w-fit",
          )}
        >
          {isEdit ? <Edit /> : "Add Category"}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>
              {isEdit ? "Edit" : "Add New"} Category {selectedCategory?.name}
            </DialogTitle>
            <DialogDescription>
              Fill the form below to add new category. Click{" "}
              {isEdit ? "update" : "save"} when you&apos;re done.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-4 flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-semibold">
                Name
              </label>
              <div className="">
                <Input
                  {...register("name")}
                  type="text"
                  id="name"
                  name="name"
                  placeholder="For example: Minuman"
                  autoComplete="off"
                  required
                />

                {errors.name && (
                  <p className="ml-2 text-sm text-red-500">
                    {errors.name.message}
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="parent_id" className="font-semibold">
                Parent Category
              </label>

              <Controller
                name="parent_id"
                control={control}
                render={({ field }) => (
                  <Select
                    onValueChange={(value) => field.onChange(Number(value))}
                    value={field.value?.toString() ?? ""}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select Parent Category" />
                    </SelectTrigger>

                    <SelectContent>
                      {categories?.data.map((ctg, i) => (
                        <SelectItem
                          key={i}
                          value={ctg.id.toString()}
                          className={``}
                        >
                          {ctg.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>
          <DialogFooter className="mt-10 flex flex-col items-center justify-center gap-4 uppercase sm:mt-5 sm:flex-row">
            <DialogClose asChild>
              <Button
                type="button"
                className="order-last w-full cursor-pointer hover:bg-red-700 sm:order-first sm:w-20"
                variant={"destructive"}
              >
                Cancel
              </Button>
            </DialogClose>

            <Button
              type="submit"
              className={`w-full cursor-pointer bg-blue-500 hover:bg-blue-600 sm:w-20 ${isPendingAddCategory || (isPendingUpdateCategory && "animate-pulse cursor-wait")}`}
            >
              {isPendingAddCategory || isPendingUpdateCategory ? (
                <Loader2 className="animate-spin" />
              ) : isEdit ? (
                "Update"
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

export default ModalFormCategory;
