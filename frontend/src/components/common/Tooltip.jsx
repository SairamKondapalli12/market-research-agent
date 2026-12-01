export default function Tooltip({ children, content }) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span className="pointer-events-none absolute -top-9 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-md bg-onyx-950 px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-lift transition-opacity group-hover:opacity-100 dark:bg-onyx-800">
        {content}
      </span>
    </span>
  );
}