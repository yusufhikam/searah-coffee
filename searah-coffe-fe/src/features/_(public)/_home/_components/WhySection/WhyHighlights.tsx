const WhyHighlights = () => {
  return (
    <div className="why_section_item_wrapper mt-10 flex w-full flex-col flex-wrap items-start justify-between">
      {highlights.map((item, idx) => (
        <div
          className="why_section_item_card group hover:bg-searah-cream-600 flex aspect-square w-full flex-none items-start justify-between gap-5 overflow-hidden border border-black transition-all duration-300 ease-in sm:h-56"
          key={idx}
        >
          <div className="relative hidden h-full flex-1/2 overflow-hidden sm:block">
            <h5 className="font-zalandoSansExpanded absolute -bottom-16 left-0 text-[7.5rem] font-bold transition-transform duration-300 ease-in group-hover:-translate-y-5 group-hover:bg-transparent group-hover:text-transparent group-hover:[-webkit-text-stroke:2px_white]">
              0{idx + 1}
            </h5>
          </div>

          <div className="h-full flex-1/2 space-y-5 px-2 py-4 group-hover:text-white">
            <h4 className="mb-20 block font-black sm:hidden">#{idx + 1}</h4>
            <h2 className="text-4xl font-black">{item.title}</h2>
            <p className="text-zinc-700 group-hover:text-zinc-300">
              {item.description}
            </p>
          </div>

          {/* <div className="flex h-full flex-3 items-center px-2 text-zinc-700">
            <p>{item.description}</p>
          </div> */}
        </div>
      ))}
    </div>
  );
};

const highlights: highlightsType[] = [
  {
    title: "Rasa Yang Searah",
    description:
      "Kami memilih biji terbaik dan meraciknya dengan presisi agar tiap cangkir memiliki karakter sendiri.",
  },
  {
    title: "Ruang Yang Nyata",
    description:
      "Kami memberikan pengalaman terbaik pada interior ruangan dan suasana agar kamu merasa nyaman.",
  },
  {
    title: "Kualitas Yang Terarah",
    description:
      "Kami menjaga keseimbangan antara rasa, suasana, dan pelayanan. Karena bagi kami pelanggan adalah prioritas utama yang harus mendapatkan rasa nyaman dan puas dalam setiap cangkir.",
  },
  {
    title: "Arah Yang Sama",
    description:
      "Disini setiap orang memiliki tujuan yang berbeda, namun semua bertemu dirasa yang sama.",
  },
];

type highlightsType = {
  title: string;
  description: string;
};

export default WhyHighlights;
