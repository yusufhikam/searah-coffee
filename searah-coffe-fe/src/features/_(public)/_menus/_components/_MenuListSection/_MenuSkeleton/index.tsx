export default function MenuListSkeleton() {
  return (
    <section
      id="menu-list"
      className={`grid h-dvh animate-pulse grid-cols-2 gap-5 p-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5`}
    >
      {Array.from({ length: 10 }).map((_, idx) => (
        <div
          key={idx}
          className="menu-card-wrapper flex h-full flex-col justify-between"
        >
          <div className="h-full w-full bg-zinc-300"></div>

          <div className="h-20 w-full bg-zinc-500"></div>
        </div>
      ))}
    </section>
  );
}
