import useSWR from "swr";
import { diffService } from "@/services/diffService";

export function useReportDiff(reportId) {
  const { data, error, isLoading } = useSWR(
    reportId ? `/diffs/reports/${reportId}` : null,
    () => diffService.getForReport(reportId),
    { shouldRetryOnError: false }
  );
  return { diff: data || null, error, isLoading };
}