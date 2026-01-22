import { ProductsResponse } from "@/utils/types/product.type";


type FetchProductsParams = {
  pageParam?: number;
  query?: string;
  sort?: "price" | "title" | ""; // restrict values
};

export const fetchProducts = async ({
  pageParam = 0,
  query = "",
  sort = "",
}: FetchProductsParams): Promise<ProductsResponse> => {
  const limit = 10;
  const skip = pageParam * limit;

  let url = `${process.env.NEXT_PUBLIC_URL}/products?limit=${limit}&skip=${skip}`;

  if (query) {
    url = `${process.env.NEXT_PUBLIC_URL}/products/search?q=${query}&limit=${limit}&skip=${skip}`;
  }

  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch products");

  const data: ProductsResponse = await res.json();
  return data;
};
