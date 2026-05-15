import { useEffect } from "react";

export function useEnsurePaginatedItemLoaded<T>(
  value: string | number | undefined,
  pages: any[],
  key: keyof T,
  fetchNextPage: () => Promise<any>,
  hasNextPage: boolean
) {
  useEffect(() => {
    if (!value || !hasNextPage) return;

    const exists = pages?.some((page) =>
      page.data?.some((item: T) => item[key]?.toString() === value.toString())
    );

    if (!exists) {
      let continueLoading = true;

      const load = async () => {
        while (continueLoading && hasNextPage) {
          const next = await fetchNextPage();
          const newPages = next.data?.pages ?? [];
          const found = newPages.some((page: any) =>
            page.data?.some((item: T) => item[key]?.toString() === value.toString())
          );
          if (found) continueLoading = false;
        }
      };

      load();
    }
  }, [value, pages, key, fetchNextPage, hasNextPage]);
}
