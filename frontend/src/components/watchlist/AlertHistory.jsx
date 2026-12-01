export default function AlertHistory({ alerts = [] }) {
  if (!alerts.length) {
    return <p className="text-sm text-ink-500">No alerts yet.</p>;
  }
  return (
    <ul className="space-y-2 text-sm">
      {alerts.map((a, i) => (
        <li key={i} className="rounded border border-ink-200 p-3">
          {a.message}
        </li>
      ))}
    </ul>
  );
}