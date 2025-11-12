"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import useCategoryController from "@/features/_(dashboard)/controllers/CategoryController/CategoryController";
import { CategoryType } from "@/types/category.type";
import { Trash2 } from "lucide-react";
import { useState } from "react";

type Props = {
  ctg: CategoryType;
};

function ModalConfirmDeleteCategory({ ctg }: Props) {
  const { isPendingDeleteCategory, mutateDeleteCategory } =
    useCategoryController();

  const [open, setOpen] = useState(false);

  const handleDelete = (id: number) => {
    mutateDeleteCategory(id, {
      onSuccess: () => {
        setTimeout(() => {
          setOpen(false);
        }, 300);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant={"destructive"}
          className="basis-1/5 cursor-pointer hover:bg-red-600"
        >
          <Trash2 />
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Are you sure you want to delete category{" "}
            <span className="text-searah-cream-500">{ctg?.name}</span> ?
          </DialogTitle>
          <DialogDescription>This action cannot be undone.</DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-center gap-4">
          <DialogClose asChild>
            <Button
              className={`cursor-pointer ${isPendingDeleteCategory && "pointer-events-none animate-pulse cursor-not-allowed"} hover:bg-zinc-600`}
            >
              CANCEL
            </Button>
          </DialogClose>

          <Button
            onClick={() => handleDelete(ctg.id)}
            variant={"destructive"}
            className={`cursor-pointer ${isPendingDeleteCategory && "pointer-events-none animate-pulse cursor-wait"} hover:bg-red-700`}
          >
            {isPendingDeleteCategory ? "Deleting..." : "DELETE"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ModalConfirmDeleteCategory;
