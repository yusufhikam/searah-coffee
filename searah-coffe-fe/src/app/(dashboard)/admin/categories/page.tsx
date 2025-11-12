import SearchBar from "@/components/SearchBar";
import ModalConfirmDeleteCategory from "@/features/_(dashboard)/_components/ModalForms/_category/ModalConfirmDeleteCategory";
import ModalFormCategory from "@/features/_(dashboard)/_components/ModalForms/_category/ModalFormCategory";
import categoryApi from "@/features/_(dashboard)/models/Category/Category.model";
import { Minus } from "lucide-react";
import dynamic from "next/dynamic";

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

type PageProps = {
  searchParams: {
    search?: string;
  };
};

async function CategoriesPage({ searchParams }: PageProps) {
  const { search } = await searchParams;
  const categories = await categoryApi.getCategoriesWithQuery({
    search,
  });

  return (
    <main className="mt-5 w-full">
      <h1 className="text-2xl font-bold">Categories Page</h1>

      <ModalFormCategory />

      <div className="sm:w-1/2">
        <SearchBar placeholder="Search Category" />

        <Table className="mt-10 rounded bg-zinc-50">
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="text-center">Parent Category</TableHead>
              <TableHead className="text-center">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.data.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center font-bold">
                  Data Not Found
                </TableCell>
              </TableRow>
            )}

            {categories.data.map((ctg, i) => {
              return (
                <TableRow key={i}>
                  <TableCell>{ctg.name}</TableCell>
                  <TableCell className="text-center">
                    {ctg.parent?.name ?? <Minus className="mx-auto" />}
                  </TableCell>
                  <TableCell className="flex items-center justify-center gap-2">
                    <ModalFormCategory categoriId={ctg.id} />

                    <ModalConfirmDeleteCategory ctg={ctg} />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </main>
  );
}

export default CategoriesPage;
