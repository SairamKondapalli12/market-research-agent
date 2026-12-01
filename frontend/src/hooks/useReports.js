import useSWR from "swr";
import { reportService } from "@/services/reportService";

export function useReports() {
  const { data, error, isLoading, mutate } = useSWR(
    "/reports",
    () => reportService.list()
  );
  return { reports: data || [], error, isLoading, mutate };
}

export function useReport(id) {
  const { data, error, isLoading, mutate } = useSWR(
    id ? `/reports/${id}` : null,
    () => reportService.get(id)
  );
  return { report: data, error, isLoading, mutate };
}