export default function AgentLogStream({ logs = [] }) {
  if (!logs.length) {
    return <p className="text-sm text-ink-500">No log entries yet.</p>;
  }
  return (
    <div className="max-h-72 overflow-y-auto rounded-md bg-ink-900 p-3 font-mono text-xs text-green-300">
      {logs.map((line, i) => (
        <div key={i}>{line}</div>
      ))}
    </div>
  );
}