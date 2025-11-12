"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import useProductController from "@/features/_(dashboard)/controllers/ProductController/ProductController";
import { ProductType } from "@/features/_(dashboard)/models/Product/ProductSchema";
import { cn } from "@/lib/utils";
import { DialogClose } from "@radix-ui/react-dialog";
import { Loader2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Props = {
  product: ProductType;
};

function ModalConfirmDeleteProduct({ product }: Props) {
  const { mutateDeleteProduct, isPendingDeleteProduct } =
    useProductController();
  const [open, setOpen] = useState(false);

  const router = useRouter();

  const handleDelete = (id: number) => {
    mutateDeleteProduct(id, {
      onSuccess: () => {
        setTimeout(() => {
          router.refresh();
          setOpen(false);
        }, 300);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen} key={product.id}>
      <DialogTrigger asChild>
        <Button
          variant={"destructive"}
          className="cursor-pointer hover:bg-red-700"
        >
          <Trash2 />
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Are you sure want to delete product{" "}
            <span className="text-searah-cream-500">{product.name}</span> ?
          </DialogTitle>
          <DialogDescription>This action cannot be undone.</DialogDescription>
        </DialogHeader>

        <DialogFooter
          className={cn(
            "mx-auto mt-5",
            isPendingDeleteProduct && "animate-pulse",
          )}
        >
          <DialogClose asChild>
            <Button
              className={cn(
                "cursor-pointer hover:bg-zinc-700",
                isPendingDeleteProduct && "cursor-not-allowed",
              )}
            >
              Close
            </Button>
          </DialogClose>

          <Button
            onClick={() => handleDelete(product.id)}
            variant={"destructive"}
            className={cn(
              "cursor-pointer hover:bg-red-700",
              isPendingDeleteProduct && "cursor-wait space-x-2",
            )}
          >
            {isPendingDeleteProduct ? (
              <>
                <Loader2 className="animate-spin" />
                Deleting...
              </>
            ) : (
              "Delete"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ModalConfirmDeleteProduct;
