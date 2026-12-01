export default function ProgressBar({ value = 0, showPercent = true }) {
  const safe = Math.max(0, Math.min(100, value));
  return (
    <div className="w-full">
      <div className="h-2 w-full overflow-hidden rounded-full bg-onyx-100 dark:bg-onyx-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary-400 to-primary-600 transition-all duration-500 ease-out"
          style={{ width: `${safe}%` }}
        />
      </div>
      {showPercent && (
        <p className="mt-1.5 text-xs font-medium text-onyx-500 dark:text-onyx-400">
          {safe}% complete
        </p>
      )}
    </div>
  );
}