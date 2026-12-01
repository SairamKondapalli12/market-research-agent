import { Download, FileJson, FileText } from "lucide-react";
import { pdf } from "@react-pdf/renderer";
import { exportJson, exportMarkdown, downloadBlob } from "@/utils/exportHelpers";
import ReportPDF from "./ReportPDF";
import { useNotifications } from "@/context/NotificationContext";

export default function ExportButtons({ report, competitors = [], events = [] }) {
  const { push } = useNotifications();

  if (!report) return null;

  const handleExportPDF = async () => {
    try {
      push("Generating PDF...", "info");
      // Generate the PDF as a blob
      const blob = await pdf(
        <ReportPDF report={report} competitors={competitors} events={events} />
      ).toBlob();
      
      // Trigger download
      downloadBlob(blob, `report-${report.id || "export"}.pdf`, "application/pdf");
      push("PDF downloaded.", "success");
    } catch (err) {
      console.error(err);
      push("Failed to generate PDF.", "error");
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <button className="btn-primary btn-sm" onClick={handleExportPDF}>
        <FileText className="h-3.5 w-3.5" />
        Download PDF
      </button>
      <button className="btn-secondary btn-sm" onClick={() => exportMarkdown(report)}>
        <Download className="h-3.5 w-3.5" />
        Export .md
      </button>
      <button className="btn-secondary btn-sm" onClick={() => exportJson(report)}>
        <FileJson className="h-3.5 w-3.5" />
        Export .json
      </button>
    </div>
  );
}