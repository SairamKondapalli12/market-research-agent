import Link from "next/link";

export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-onyx-200 bg-onyx-50/50 py-14 text-center dark:border-onyx-800 dark:bg-onyx-900/50">
      {Icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-onyx-400 shadow-xs dark:bg-onyx-900">
          <Icon className="h-5 w-5" />
        </div>
      )}
      <p className="text-sm font-semibold text-onyx-900 dark:text-white">{title}</p>
      {description && (
        <p className="mt-1 max-w-sm text-xs text-onyx-500 dark:text-onyx-400">
          {description}
        </p>
      )}
      {action && (
        <Link href={action.href} className="btn-primary btn-sm mt-5">
          {action.label}
        </Link>
      )}
    </div>
  );
}