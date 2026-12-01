import useSWR from "swr";
import { onepagerService } from "@/services/onepagerService";

export function useOnePager(reportId, enabled = true) {
  const { data, error, isLoading } = useSWR(
    enabled && reportId ? `/onepager/reports/${reportId}` : null,
    () => onepagerService.get(reportId),
    { shouldRetryOnError: false, revalidateOnFocus: false }
  );
  return { onepager: data || null, error, isLoading };
}