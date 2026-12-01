export default function EventFilters({ value, onChange }) {
  const eventTypes = [
    { value: "", label: "All events" },
    { value: "product_launch", label: "Product launch" },
    { value: "funding", label: "Funding" },
    { value: "partnership", label: "Partnership" },
    { value: "acquisition", label: "Acquisition" },
    { value: "leadership_change", label: "Leadership" },
    { value: "expansion", label: "Expansion" },
  ];

  return (
    <div className="flex flex-wrap gap-3">
      <select
        className="input max-w-xs"
        value={value.event_type || ""}
        onChange={(e) => onChange({ ...value, event_type: e.target.value })}
      >
        {eventTypes.map((t) => (
          <option key={t.value} value={t.value}>
            {t.label}
          </option>
        ))}
      </select>
      <input
        className="input max-w-xs"
        placeholder="Filter by company"
        value={value.company || ""}
        onChange={(e) => onChange({ ...value, company: e.target.value })}
      />
      <select
        className="input max-w-xs"
        value={value.min_significance || 1}
        onChange={(e) =>
          onChange({ ...value, min_significance: Number(e.target.value) })
        }
      >
        {[1, 4, 6, 8].map((s) => (
          <option key={s} value={s}>
            Significance ≥ {s}
          </option>
        ))}
      </select>
    </div>
  );
}