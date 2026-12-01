import { useState } from "react";
import { MoreHorizontal, Shield, Trash2, User } from "lucide-react";
import Avatar from "@/components/common/Avatar";
import SearchInput from "@/components/common/SearchInput";
import Pagination from "@/components/common/Pagination";
import EmptyState from "@/components/common/EmptyState";
import { useDebounce } from "@/hooks/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import { formatDateTime } from "@/utils/formatters";

const ROLE_BADGE = {
  admin: "badge-primary",
  user: "badge-neutral",
};

export default function UserTable({
  users = [],
  onDelete,
  onToggleActive,
  currentUserId,
}) {
  const [query, setQuery] = useState("");
  const debounced = useDebounce(query, 250);

  const filtered = users.filter((u) => {
    if (!debounced.trim()) return true;
    const q = debounced.toLowerCase();
    return (
      (u.email || "").toLowerCase().includes(q) ||
      (u.full_name || "").toLowerCase().includes(q)
    );
  });

  const { page, setPage, pageSize, total, pageItems } = usePagination(filtered, 10);

  return (
    <div className="card">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-onyx-900 dark:text-white">
            Users
          </h2>
          <p className="text-xs text-onyx-500 dark:text-onyx-400">
            {total} account{total === 1 ? "" : "s"} in this workspace
          </p>
        </div>
        <div className="w-full max-w-xs">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search by name or email…"
          />
        </div>
      </div>

      {!total ? (
        <EmptyState
          icon={User}
          title="No users found"
          description={
            debounced
              ? "Try a different search term."
              : "Users will appear here once accounts are created."
          }
        />
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-onyx-200 text-left text-[11px] uppercase tracking-wider text-onyx-500 dark:border-onyx-800">
                  <th className="py-3 pr-4 font-medium">User</th>
                  <th className="py-3 pr-4 font-medium">Role</th>
                  <th className="py-3 pr-4 font-medium">Status</th>
                  <th className="py-3 pr-4 font-medium">Joined</th>
                  <th className="py-3 text-right font-medium"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-onyx-100 dark:divide-onyx-800/60">
                {pageItems.map((u) => {
                  const isSelf = u.id === currentUserId;
                  return (
                    <tr
                      key={u.id}
                      className="transition-colors hover:bg-onyx-50/60 dark:hover:bg-onyx-800/30"
                    >
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-3">
                          <Avatar name={u.full_name || u.email} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate font-medium text-onyx-900 dark:text-white">
                              {u.full_name || "Unnamed user"}
                              {isSelf && (
                                <span className="ml-2 text-[10px] font-normal uppercase tracking-wider text-primary-600">
                                  You
                                </span>
                              )}
                            </p>
                            <p className="truncate text-xs text-onyx-500">
                              {u.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 pr-4">
                        {u.is_superuser ? (
                          <span className={ROLE_BADGE.admin}>
                            <Shield className="h-3 w-3" />
                            Admin
                          </span>
                        ) : (
                          <span className={ROLE_BADGE.user}>User</span>
                        )}
                      </td>
                      <td className="py-3 pr-4">
                        <button
                          onClick={() => !isSelf && onToggleActive?.(u)}
                          disabled={isSelf}
                          className={
                            u.is_active ? "badge-success" : "badge-danger"
                          }
                          title={isSelf ? "You cannot toggle your own status" : "Toggle active status"}
                        >
                          {u.is_active ? "Active" : "Inactive"}
                        </button>
                      </td>
                      <td className="py-3 pr-4 text-xs text-onyx-500">
                        {formatDateTime(u.created_at)}
                      </td>
                      <td className="py-3 text-right">
                        {!isSelf && (
                          <button
                            onClick={() => onDelete?.(u)}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-danger-600 transition-colors hover:bg-danger-50 dark:hover:bg-danger-500/10"
                            aria-label="Delete user"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <Pagination
            page={page}
            pageSize={pageSize}
            total={total}
            onChange={setPage}
          />
        </>
      )}
    </div>
  );
}