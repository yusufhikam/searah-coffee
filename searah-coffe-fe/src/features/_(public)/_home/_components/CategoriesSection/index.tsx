import CategoryPublicApi from "../../model/Category.model";

import CategoriesSectionAnimation from "../../_animations/CategoriesSectionAnimation";
import dynamic from "next/dynamic";

const ScrollerLink = dynamic(() => import("@/components/ScrollerLink"));

const CategoriesSection = async () => {
  const categories = await CategoryPublicApi.getPrimaryCategories();
  return (
    <>
      <section className="categories_section_wrapper bg-white px-5 py-40">
        <h2 className="font-zalandoSansExpanded categories_section_title text-[2.8rem] font-black sm:text-6xl">
          CATEGORIES
        </h2>
        <div className="mt-20">
          {categories &&
            categories.map((ctg) => (
              <ScrollerLink
                key={ctg.id}
                href={`/menus?category=${ctg.slug}`}
                title={ctg.name}
                itemAlign="between"
                positionArrow="static"
              />
            ))}
        </div>
      </section>

      <CategoriesSectionAnimation categories={categories} />
    </>
  );
};

export default CategoriesSection;
