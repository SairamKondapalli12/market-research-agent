export function downloadBlob(content, filename, mime = "text/plain") {
  // If content is already a Blob, use it directly. Otherwise, create one.
  const blob = content instanceof Blob ? content : new Blob([content], { type: mime });
  
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportMarkdown(report) {
  downloadBlob(
    report.report_content || "",
    `report-${report.id || "export"}.md`,
    "text/markdown"
  );
}

export function exportJson(report) {
  downloadBlob(
    JSON.stringify(report, null, 2),
    `report-${report.id || "export"}.json`,
    "application/json"
  );
}

export function exportCsv(rows, filename = "export.csv") {
  if (!rows || !rows.length) return;
  const headers = Object.keys(rows[0]);
  const lines = [
    headers.join(","),
    ...rows.map((r) =>
      headers
        .map((h) => `"${String(r[h] ?? "").replace(/"/g, '""')}"`)
        .join(",")
    ),
  ];
  downloadBlob(lines.join("\n"), filename, "text/csv");
}