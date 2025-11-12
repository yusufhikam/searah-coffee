import { cn, moneyFormatter } from "@/lib/utils";
import { SignatureDrinksType } from "@/types/product.type";
import Image from "next/image";

type CardSignatureDrinkProps = React.HTMLAttributes<HTMLDivElement> & {
  product: SignatureDrinksType;
  className?: string;
};

const storageURL = process.env.NEXT_PUBLIC_BASE_STORAGE_URL;

const CardSignatureDrinkItem = ({
  product,
  className,
  ...props
}: CardSignatureDrinkProps) => {
  return (
    <div
      {...props}
      className={cn(
        "bg-searah-cream-500/60 card_signature_drink_item hover:bg-searah-cream-500 mx-auto flex h-[450px] w-4/5 flex-col items-center gap-4 overflow-hidden border p-4 shadow-lg shadow-black/20 backdrop-blur-xl sm:h-[250px] sm:w-2/3 sm:flex-row sm:items-start",
        className,
      )}
    >
      <div className="relative aspect-[4/5] h-2/3 w-full sm:h-full sm:flex-1">
        <Image
          src={`${storageURL}/${product.thumbnail}`}
          alt={`${product.name} thumbnail`}
          fill
          sizes="(min-width: 768px) 100vw, 33vw"
          className="rounded-lg object-cover"
        />
      </div>

      <div className="flex h-full flex-col items-center justify-between font-serif sm:flex-2">
        <div>
          <h2 className="text-center text-2xl font-bold">{product.name}</h2>
          <p className="text-center">{product.description}</p>
        </div>

        <p className="font-zalandoSansExpanded text-2xl font-bold sm:self-end">
          {moneyFormatter(product.price)}
        </p>
      </div>
    </div>
  );
};

export default CardSignatureDrinkItem;
