export default function MonitoringFrequency({ value, onChange }) {
  const opts = ["daily", "weekly", "monthly"];
  return (
    <select className="input max-w-xs" value={value} onChange={(e) => onChange(e.target.value)}>
      {opts.map((o) => (
        <option key={o} value={o}>
          {o[0].toUpperCase() + o.slice(1)}
        </option>
      ))}
    </select>
  );
}