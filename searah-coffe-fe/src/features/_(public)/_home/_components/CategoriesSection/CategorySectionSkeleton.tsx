const CategorySectionSkeleton = () => {
  return (
    <section className="mx-auto w-11/12 animate-pulse rounded-lg bg-zinc-300 px-5 py-20">
      <div className="h-16 w-2/3 bg-zinc-500" />

      <div className="mt-20 space-y-1">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div className="flex items-center justify-between py-3" key={idx}>
            <div className="h-10 w-1/2 bg-zinc-500" />
            <div className="aspect-square h-10 bg-zinc-500" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategorySectionSkeleton;
