import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ProductImageType } from "@/features/_(dashboard)/models/Product/ProductSchema";
import { baseStorageUrl } from "@/lib/utils";
import Image from "next/image";
import React from "react";

type Props = {
  productImages: ProductImageType[];
};
function ProductImagesCarousel({ productImages }: Props) {
  return (
    <Carousel className="relative mx-auto w-full max-w-md">
      <CarouselContent className="-ml-1">
        {productImages.map((image, i) => (
          <CarouselItem key={i} className="basis-1/2 pl-2 lg:basis-1/3">
            <div className="py-4">
              <Image
                src={`${baseStorageUrl}/${image.path}`}
                width={500}
                height={500}
                className="aspect-[4/5] h-auto w-auto rounded-md bg-cover object-cover"
                alt="product image"
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      {/* <div className="absolute inset-0 z-5"> */}
      <CarouselPrevious />
      <CarouselNext />
      {/* </div> */}
    </Carousel>
  );
}

export default ProductImagesCarousel;
