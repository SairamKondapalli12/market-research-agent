export default function ResearchDepthSelector({ value, onChange }) {
  const options = [
    { value: "quick", label: "Quick" },
    { value: "standard", label: "Standard" },
    { value: "deep", label: "Deep" },
  ];
  return (
    <div className="inline-flex rounded-md border border-ink-200 bg-white p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`rounded px-3 py-1 text-sm ${
            value === o.value ? "bg-brand-600 text-white" : "text-ink-700"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}