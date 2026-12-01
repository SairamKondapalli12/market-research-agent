import Link from "next/link";
import clsx from "clsx";

export default function Logo({ size = "md", href = "/", showText = true }) {
  const sizes = {
    sm: { box: "h-7 w-7", icon: "h-3.5 w-3.5", title: "text-sm", sub: "text-[9px]" },
    md: { box: "h-9 w-9", icon: "h-4 w-4", title: "text-sm", sub: "text-[10px]" },
    lg: { box: "h-11 w-11", icon: "h-5 w-5", title: "text-base", sub: "text-[11px]" },
  };
  const s = sizes[size] || sizes.md;

  const content = (
    <div className="group flex items-center gap-2.5">
      <div
        className={clsx(
          "relative flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-glow-sm transition-transform group-hover:scale-105",
          s.box
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={clsx("text-white", s.icon)}
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v6" />
          <path d="M12 17v6" />
          <path d="M4.22 4.22l4.24 4.24" />
          <path d="M15.54 15.54l4.24 4.24" />
          <path d="M1 12h6" />
          <path d="M17 12h6" />
          <path d="M4.22 19.78l4.24-4.24" />
          <path d="M15.54 8.46l4.24-4.24" />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 animate-pulse-slow rounded-full bg-primary-400 ring-2 ring-white dark:ring-onyx-950" />
      </div>
      {showText && (
        <div className="leading-tight">
          <p className={clsx("font-semibold tracking-tight text-onyx-900 dark:text-onyx-50", s.title)}>
            AI Market Research
          </p>
          <p className={clsx("font-medium uppercase tracking-widest text-onyx-400 dark:text-onyx-500", s.sub)}>
            Autonomous Intelligence
          </p>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-block">
        {content}
      </Link>
    );
  }
  return content;
}