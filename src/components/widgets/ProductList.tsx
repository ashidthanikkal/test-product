"use client";

import ProductGrid from "@/components/ui/productGrid";
import { useProducts } from "../../lib/hooks/useProduct";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import Loading from "@/app/loading";
import { useInfiniteScroll } from "@/lib/hooks/useInfiniteScroll";
import { SortOption } from "@/utils/types/sort.type";
import { sortProducts } from "@/utils/sortProducts";

export default function ProductList({
  search,
  sort,
}: {
  search: string;
  sort: SortOption;
}) {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useProducts(search);

  const loadMoreRef = useInfiniteScroll(
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  );

  if (isLoading)
    return (
      <div>
        <Loading />
      </div>
    );
  if (isError) return <p>Something went wrong</p>;

  const products = data?.pages.flatMap((page) => page.products) || []
  const sortedProducts = sortProducts(products, sort);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="mx-auto max-w-360 flex flex-col">
      {products ? (
        <div className="mx-5 md:mx-10">
          <div
            className="p-2 md:p-3  bg-gray-300 rounded-full shadow bottom-3 right-3 md:bottom-10 md:right-10 z-50 fixed cursor-pointer"
            onClick={scrollToTop}
          >
            <div className="p-2 md:p-4 rounded-full w-full bg-gray-200">
              <KeyboardArrowUpIcon fontSize="large" />
            </div>
          </div>

          <ProductGrid products={sortedProducts} />

          {hasNextPage && (
            <div ref={loadMoreRef} className="h-16 text-center">
              {isFetchingNextPage && <p>Loading more…</p>}
            </div>
          )}
        </div>
      ) : (
        <div>
          <Loading />
        </div>
      )}
    </div>
  );
}
