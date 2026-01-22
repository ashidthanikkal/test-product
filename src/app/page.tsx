"use client";
import ProductList from "@/components/widgets/ProductList";
import { useDebounce } from "@/lib/hooks/useDebounce";
import { useProducts } from "@/lib/hooks/useProduct";
import { Product } from "@/utils/types/product.type";
import { SortOption } from "@/utils/types/sort.type";
import dynamic from "next/dynamic";
import { useState } from "react";

const ProductSearch = dynamic(() => import("../components/ui/serachBar"), {
  ssr: false,
});

const SortSelect = dynamic(() => import("../components/ui/sortSelect"), {
  ssr: false,
});


export default function Home() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);
 const [sort, setSort] = useState<SortOption>("");
  const debouncedSearch = useDebounce(search, 500);

  const { data, isLoading, isError } = useProducts(debouncedSearch);

  const products: Product[] =
    data?.pages.flatMap((page) => page.products) ?? [];

  return (
    <div>
      <div className="my-6 mx-auto px-5 md:px-10 max-w-150">
        <div className="flex gap-2">
          <ProductSearch
            value={search}
            onChange={setSearch}
            options={products}
            loading={isLoading}
            onSelect={(product) => setSelected(product)}
          />
          <SortSelect value={sort} onChange={setSort} />
        </div>
      </div>
      <div>
        <ProductList search={debouncedSearch} sort={sort} />
      </div>
    </div>
  );
}
