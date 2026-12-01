import { useMemo, useState } from "react";

export function usePagination(items = [], initialPageSize = 10) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, totalPages);

  const pageItems = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, safePage, pageSize]);

  const goTo = (n) => setPage(Math.max(1, Math.min(totalPages, n)));
  const next = () => goTo(safePage + 1);
  const prev = () => goTo(safePage - 1);

  return {
    page: safePage,
    setPage: goTo,
    pageSize,
    setPageSize,
    total,
    totalPages,
    pageItems,
    next,
    prev,
    hasNext: safePage < totalPages,
    hasPrev: safePage > 1,
  };
}