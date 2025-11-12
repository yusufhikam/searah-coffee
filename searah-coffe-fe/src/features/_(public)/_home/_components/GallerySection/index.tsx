import TiltImage from "./TiltImage";

export default function GallerySection() {
  return (
    <section className="bg-zinc-950 text-white sm:h-[80dvh]">
      <div className="flex flex-col items-center justify-between gap-2 px-2 py-12 sm:flex-row">
        {images.map((image, idx) => {
          return <TiltImage key={idx} image={image} reverse={idx % 2 === 1} />;
        })}
      </div>
    </section>
  );
}

const images = [
  {
    src: "/images/chawis_10.webp",
    alt: "Gallery Image 1",
  },
  {
    src: "/images/chawis_20.webp",
    alt: "Gallery Image 2",
  },
  {
    src: "/images/chawis_29.webp",
    alt: "Gallery Image 3",
  },
  {
    src: "/images/chawis_31.webp",
    alt: "Gallery Image 4",
  },
  {
    src: "/images/chawis_22.webp",
    alt: "Gallery Image 5",
  },
  {
    src: "/images/chawis_19.webp",
    alt: "Gallery Image 6",
  },
];
