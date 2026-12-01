export default function Loader({ label = "Loading...", size = "md" }) {
  const sizes = {
    sm: { dot: "h-2 w-2", text: "text-xs" },
    md: { dot: "h-2.5 w-2.5", text: "text-sm" },
    lg: { dot: "h-3 w-3", text: "text-base" },
  };
  const s = sizes[size] || sizes.md;

  return (
    <div className={`flex items-center gap-3 text-onyx-500 dark:text-onyx-400 ${s.text}`}>
      <span className="flex gap-1">
        <span className={`${s.dot} animate-blink rounded-full bg-primary-500`} style={{ animationDelay: "0ms" }} />
        <span className={`${s.dot} animate-blink rounded-full bg-primary-500`} style={{ animationDelay: "200ms" }} />
        <span className={`${s.dot} animate-blink rounded-full bg-primary-500`} style={{ animationDelay: "400ms" }} />
      </span>
      {label}
    </div>
  );
}