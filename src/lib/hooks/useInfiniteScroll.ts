import { useEffect, useRef } from "react";

export function useInfiniteScroll(
  onLoadMore: () => void,
  hasNextPage?: boolean,
  isFetchingNextPage?: boolean
) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!hasNextPage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
          onLoadMore();
        }
      },
      {
        rootMargin: "300px",
      }
    );

    const el = ref.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, [onLoadMore, hasNextPage, isFetchingNextPage]);

  return ref;
}
