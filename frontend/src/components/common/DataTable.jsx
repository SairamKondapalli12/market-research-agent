import { useMemo, useState } from "react";
import clsx from "clsx";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import Pagination from "./Pagination";
import EmptyState from "./EmptyState";

/**
 * Reusable sortable + paginated table.
 *
 * Columns: [{ key, label, sortable?, align?, render? }]
 * rows: array of objects
 */
export default function DataTable({
  columns = [],
  rows = [],
  pageSize = 10,
  emptyState,
  onRowClick,
  dense = false,
}) {
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState("asc");
  const [page, setPage] = useState(1);

  const sorted = useMemo(() => {
    if (!sortKey) return rows;
    const copy = [...rows];
    copy.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (av == null && bv == null) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      if (typeof av === "number" && typeof bv === "number") {
        return sortDir === "asc" ? av - bv : bv - av;
      }
      return sortDir === "asc"
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
    return copy;
  }, [rows, sortKey, sortDir]);

  const total = sorted.length;
  const paged = sorted.slice((page - 1) * pageSize, page * pageSize);

  const toggleSort = (col) => {
    if (!col.sortable) return;
    if (sortKey === col.key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(col.key);
      setSortDir("asc");
    }
  };

  const SortIcon = ({ col }) => {
    if (!col.sortable) return null;
    if (sortKey !== col.key) {
      return <ChevronsUpDown className="h-3 w-3 text-onyx-400" />;
    }
    return sortDir === "asc" ? (
      <ArrowUp className="h-3 w-3 text-primary-600" />
    ) : (
      <ArrowDown className="h-3 w-3 text-primary-600" />
    );
  };

  if (!total) {
    return (
      <div className="card">
        {emptyState || (
          <EmptyState
            title="No data"
            description="Nothing to display here yet."
          />
        )}
      </div>
    );
  }

  const cellPad = dense ? "py-2" : "py-3";

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-xl border border-onyx-200 dark:border-onyx-800">
        <table className="min-w-full text-sm">
          <thead className="bg-onyx-50 dark:bg-onyx-900">
            <tr className="text-left text-[11px] uppercase tracking-wider text-onyx-500">
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => toggleSort(col)}
                  className={clsx(
                    "px-4 font-medium",
                    cellPad,
                    col.sortable && "cursor-pointer select-none hover:text-onyx-800 dark:hover:text-onyx-200",
                    col.align === "right" && "text-right",
                    col.align === "center" && "text-center"
                  )}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {col.label}
                    <SortIcon col={col} />
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-onyx-100 dark:divide-onyx-800/60">
            {paged.map((row, i) => (
              <tr
                key={row.id || i}
                onClick={() => onRowClick?.(row)}
                className={clsx(
                  "transition-colors",
                  onRowClick && "cursor-pointer hover:bg-onyx-50/60 dark:hover:bg-onyx-800/30"
                )}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={clsx(
                      "px-4 text-onyx-700 dark:text-onyx-300",
                      cellPad,
                      col.align === "right" && "text-right",
                      col.align === "center" && "text-center"
                    )}
                  >
                    {col.render ? col.render(row[col.key], row) : (row[col.key] ?? "—")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {total > pageSize && (
        <Pagination
          page={page}
          pageSize={pageSize}
          total={total}
          onChange={setPage}
        />
      )}
    </div>
  );
}