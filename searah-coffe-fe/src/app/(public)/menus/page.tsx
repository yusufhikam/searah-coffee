import MenuListSkeleton from "@/features/_(public)/_menus/_components/_MenuListSection/_MenuSkeleton";
import menuApi from "@/features/_(public)/_menus/_model/Menu.model";
import { Suspense } from "react";
import dynamic from "next/dynamic";
import categoryApi from "@/features/_(dashboard)/models/Category/Category.model";
import MenuListSection from "@/features/_(public)/_menus/_components/_MenuListSection";
import MyPagination from "@/components/MyPagination";
import MenuInfoSection from "@/features/_(public)/_menus/_components/_MenuInfoSection";

// const MenuListSection = dynamic(
//   () => import("@/features/_(public)/_menus/_components/_MenuListSection"),
// );

const HeroSectionMenus = dynamic(
  () => import("@/features/_(public)/_menus/_components/_HeroSectionMenus"),
);

const CategoryTitle = dynamic(
  () => import("@/features/_(public)/_menus/_components/CategoryTitle"),
);

const MenuFilterBar = dynamic(
  () => import("@/features/_(public)/_menus/_components/MenuFilterBar"),
);

const MenuAnimations = dynamic(
  () => import("@/features/_(public)/_menus/animations/index"),
);

type Props = {
  searchParams: Record<string, string | number | undefined>;
};

const MenusPage = async ({ searchParams }: Props) => {
  const { page, category, max_price, min_price, search } = await searchParams;

  const [menus, categories] = await Promise.all([
    menuApi.getMenus({
      params: {
        page,
        category,
        max_price,
        min_price,
        search,
      },
    }),
    categoryApi.getCategories(),
  ]);

  // const menus = await menuApi.getMenus({
  //   params: {
  //     page,
  //     category,
  //     max_price,
  //     min_price,
  //     search,
  //   },
  // });

  // const categories = await categoryApi.getCategories();

  return (
    <>
      <main className="h-full overflow-hidden scroll-smooth bg-zinc-950 text-white">
        <HeroSectionMenus />

        <CategoryTitle category={category} />

        <MenuFilterBar categories={categories.data} />

        <Suspense fallback={<MenuListSkeleton />}>
          <MenuListSection menus={menus} />
        </Suspense>

        <MyPagination
          params={searchParams}
          currentPage={menus.current_page}
          lastPage={menus.last_page}
          roundless
          variant="dark"
          arrowButtons
        />

        <hr className="mx-5 my-20" />

        <MenuInfoSection />
      </main>

      <MenuAnimations />
    </>
  );
};

export default MenusPage;
