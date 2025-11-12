import productApi from "@/features/_(dashboard)/models/Product/Product.model";
import { moneyFormatter } from "@/lib/utils";
import dynamic from "next/dynamic";
import Image from "next/image";

const Table = dynamic(() =>
  import("@/components/ui/table").then((mod) => mod.Table),
);
const TableHeader = dynamic(() =>
  import("@/components/ui/table").then((mod) => mod.TableHeader),
);
const TableRow = dynamic(() =>
  import("@/components/ui/table").then((mod) => mod.TableRow),
);
const TableHead = dynamic(() =>
  import("@/components/ui/table").then((mod) => mod.TableHead),
);
const TableBody = dynamic(() =>
  import("@/components/ui/table").then((mod) => mod.TableBody),
);
const TableCell = dynamic(() =>
  import("@/components/ui/table").then((mod) => mod.TableCell),
);

const ModalFormProduct = dynamic(
  () =>
    import(
      "@/features/_(dashboard)/_components/ModalForms/_product/ModalFormProduct"
    ),
);

const ModalConfirmDeleteProduct = dynamic(
  () =>
    import(
      "@/features/_(dashboard)/_components/ModalForms/_product/ModalConfirmDeleteProduct"
    ),
);

const SearchBar = dynamic(() => import("@/components/SearchBar"));

const MyPagination = dynamic(() => import("@/components/MyPagination"));

type ProductPageProps = {
  searchParams: Record<string, string | undefined>;
};
async function ProductPage({ searchParams }: ProductPageProps) {
  const { search, page } = await searchParams;

  const parsedPageParam = Number(page);

  const products = await productApi.getProductsWithParams({
    params: { search, page: parsedPageParam },
  });
  const storageBaseUrl = process.env.NEXT_PUBLIC_BASE_STORAGE_URL;

  return (
    <main className="mt-5 w-full">
      <h1 className="text-2xl font-bold">Products Page</h1>

      <div className="w-full sm:w-2/3">
        <ModalFormProduct />
        <SearchBar placeholder="Search Product" />

        <Table className="mt-10 overflow-hidden rounded bg-zinc-50">
          <TableHeader className="bg-searah-cream-400/30 font-bold">
            <TableRow>
              <TableHead className="text-center">#</TableHead>
              <TableHead>Name</TableHead>
              <TableHead className="text-center">Thumbnail</TableHead>
              <TableHead className="text-center">Category</TableHead>
              <TableHead className="text-center">Price</TableHead>
              <TableHead className="text-center">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.data.data.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center font-bold">
                  Data Not Found
                </TableCell>
              </TableRow>
            )}

            {products.data.data &&
              products.data.data.map((product, i) => {
                // console.log(product.thumbnail);
                return (
                  <TableRow key={product.id}>
                    <TableCell className="border-r text-center font-bold">
                      {i + 1}
                    </TableCell>
                    <TableCell>{product.name}</TableCell>
                    <TableCell>
                      <Image
                        src={storageBaseUrl + "/" + product.thumbnail}
                        alt={product.name}
                        width={500}
                        height={500}
                        className="m-auto h-10 w-10 object-cover"
                      />
                    </TableCell>
                    <TableCell className="text-center">
                      {product.category.name}
                    </TableCell>
                    <TableCell className="text-center font-semibold">
                      {moneyFormatter(product.price)}
                    </TableCell>
                    <TableCell className="m-auto flex items-center justify-center space-x-2 text-center">
                      {/* EDIT BUTTON */}
                      <ModalFormProduct product={product} />
                      {/* DELETE BUTTON */}
                      <ModalConfirmDeleteProduct product={product} />
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>

        <MyPagination
          params={searchParams}
          currentPage={products.data.current_page}
          lastPage={products.data.last_page}
        />
      </div>
    </main>
  );
}

export default ProductPage;
