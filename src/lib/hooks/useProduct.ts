import { useInfiniteQuery } from "@tanstack/react-query";
import { ProductsResponse } from "@/utils/types/product.type";
import { fetchProducts } from "../api/productsApi";

export const useProducts = (query: string) => {
  return useInfiniteQuery<ProductsResponse, Error>({
    queryKey: ["products", query],
    initialPageParam: 0,

    queryFn: ({ pageParam }) =>
      fetchProducts({ pageParam: pageParam as number, query }),

    getNextPageParam: (lastPage, allPages) => {
      const loaded = allPages.reduce(
        (sum, page) => sum + page.products.length,
        0
      );

      // When loaded >= total → STOP pagination
      if (loaded >= lastPage.total) {
        return undefined;
      }

      return allPages.length;
    },
  });
};
