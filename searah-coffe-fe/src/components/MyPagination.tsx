import { buildQuery } from "@/lib/buildQuery";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./ui/pagination";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";

interface MyPaginationProps {
  currentPage: number;
  lastPage: number;
  params: Record<string, string | number | undefined>;
  roundless?: boolean;
  variant?: "light" | "dark";
  arrowButtons?: boolean;
}

async function MyPagination({
  currentPage,
  lastPage,
  params,
  roundless = false,
  variant = "light",
  arrowButtons = false,
}: MyPaginationProps) {
  const searchParams = await params;

  const pages: (number | string)[] = [];
  const delta = 3;

  const startPage = Math.max(1, currentPage - delta);
  const endPage = Math.min(lastPage, currentPage + delta);

  if (startPage > 1) pages.push(1);

  if (startPage > 2) pages.push("...");

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  if (endPage < lastPage - 1) pages.push("...");

  if (endPage < lastPage) pages.push(lastPage);

  // hidden pagination while currentPage === 1
  if (lastPage === 1) {
    return null;
  }

  return (
    <Pagination className="my-10">
      <PaginationContent>
        <PaginationItem className="h-full">
          {arrowButtons ? (
            <ArrowButtons
              currentPage={currentPage}
              direction="prev"
              lastPage={lastPage}
              params={searchParams}
              arrowButtons={arrowButtons}
              roundless={roundless}
              variant={variant}
            />
          ) : (
            <PaginationPrevious
              href={
                currentPage === 1
                  ? "#"
                  : `?${buildQuery({ params: { ...searchParams, page: currentPage - 1 } })}`
              }
              className={cn(
                `${currentPage === 1 && "pointer-events-none opacity-50"} hover:bg-searah-cream-500 me-5 hover:text-white`,
                roundless && "rounded-none ring",
                variant === "dark" && "hover:bg-white hover:text-black",
              )}
            />
          )}
        </PaginationItem>

        {pages.map((page, i) => {
          const isActive = page === currentPage;

          if (page === "...") {
            return (
              <PaginationItem key={i}>
                <PaginationLink href={"#"} className="pointer-events-none">
                  ...
                </PaginationLink>
              </PaginationItem>
            );
          }

          return (
            <PaginationItem key={i}>
              <PaginationLink
                href={`?${buildQuery({ params: { ...searchParams, page } })}`}
                isActive={page === currentPage}
                scroll={false}
                className={cn(
                  ``,
                  lastPage === 1 && "hidden",
                  isActive && variant === "dark"
                    ? "hover:bg-searah-cream-500 bg-white text-black hover:text-white"
                    : "hover:bg-searah-cream-500 hover:text-white",

                  roundless && "rounded-none border",
                )}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          );
        })}

        <PaginationItem>
          {arrowButtons ? (
            <ArrowButtons
              currentPage={currentPage}
              direction="next"
              lastPage={lastPage}
              params={searchParams}
              arrowButtons={arrowButtons}
              roundless={roundless}
              variant={variant}
            />
          ) : (
            <PaginationNext
              href={
                currentPage === lastPage
                  ? "#"
                  : `?${buildQuery({ params: { ...searchParams, page: currentPage + 1 } })}`
              }
              className={cn(
                `${currentPage === lastPage && "pointer-events-none opacity-50"} hover:bg-searah-cream-500 ms-5 hover:text-white`,

                roundless && "rounded-none ring",
                variant === "dark" && "hover:bg-white hover:text-black",
              )}
            />
          )}
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

interface arrowButtonsProps extends MyPaginationProps {
  direction: "prev" | "next";
}

const ArrowButtons = ({
  currentPage,
  params,
  direction,
  roundless,
  variant,
  lastPage,
}: arrowButtonsProps) => {
  return (
    <Link
      href={
        currentPage === 1 && direction === "prev"
          ? "#"
          : currentPage === lastPage && direction === "next"
            ? "#"
            : `?${buildQuery({ params: { ...params, page: currentPage + (direction === "prev" ? -1 : +1) } })}`
      }
      className={cn(
        "hover:bg-searah-cream-500 group relative mx-1 inline-flex h-full w-10 items-center justify-center border p-2 hover:text-white",
        currentPage === 1 &&
          direction === "prev" &&
          "pointer-events-none opacity-50",
        currentPage === lastPage &&
          direction === "next" &&
          "pointer-events-none opacity-50",
        roundless && "rounded-none",
        variant === "dark" && "hover:bg-white hover:text-black",
      )}
    >
      <Image
        src={"/images/logo/Logo_arrow.png"}
        alt="previous_logo"
        width={20}
        height={20}
        priority
        className={cn(
          `object-contain object-center transition-all duration-300 group-hover:invert`,
          direction === "prev" && "rotate-180",
        )}
      />
    </Link>
  );
};

export default MyPagination;
