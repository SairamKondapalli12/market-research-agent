export default function SentimentGauge({ score = 0, size = "md" }) {
  const safe = Math.max(-1, Math.min(1, score || 0));
  const pct = ((safe + 1) / 2) * 100;

  const colors =
    safe > 0.15
      ? "from-success-400 to-success-600"
      : safe < -0.15
      ? "from-danger-400 to-danger-600"
      : "from-onyx-400 to-onyx-500";

  const sizes = {
    sm: { bar: "h-1.5", text: "text-xs" },
    md: { bar: "h-2", text: "text-sm" },
    lg: { bar: "h-3", text: "text-base" },
  };
  const s = sizes[size] || sizes.md;

  return (
    <div className="w-full">
      <div className={`relative w-full overflow-hidden rounded-full bg-onyx-100 dark:bg-onyx-800 ${s.bar}`}>
        <div
          className={`absolute left-0 top-0 h-full bg-gradient-to-r ${colors} transition-all duration-700`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="mt-1 flex items-center justify-between text-xs text-onyx-500 dark:text-onyx-400">
        <span>-1.0</span>
        <span className={`font-semibold text-onyx-900 dark:text-white ${s.text}`}>
          {safe >= 0 ? "+" : ""}{safe.toFixed(2)}
        </span>
        <span>+1.0</span>
      </div>
    </div>
  );
}