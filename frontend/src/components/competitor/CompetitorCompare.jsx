export default function CompetitorCompare({ competitors = [] }) {
  if (!competitors.length) return null;
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="border-b border-ink-200 text-left text-ink-500">
            <th className="py-2 pr-4">Name</th>
            <th className="py-2 pr-4">Website</th>
            <th className="py-2 pr-4">Market Share</th>
            <th className="py-2 pr-4">Direct</th>
          </tr>
        </thead>
        <tbody>
          {competitors.map((c) => (
            <tr key={c.id} className="border-b border-ink-100">
              <td className="py-2 pr-4 font-medium">{c.name}</td>
              <td className="py-2 pr-4 text-ink-500">{c.website || "—"}</td>
              <td className="py-2 pr-4">{c.market_share_estimate || "—"}</td>
              <td className="py-2 pr-4">{c.is_direct ? "Yes" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}