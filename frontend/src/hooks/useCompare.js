import useSWR from "swr";
import { compareService } from "@/services/compareService";

export function useCompare(leftId, rightId) {
  const key = leftId && rightId ? `/compare:${leftId}:${rightId}` : null;
  const { data, error, isLoading } = useSWR(
    key,
    () => compareService.compare(leftId, rightId),
    { shouldRetryOnError: false }
  );
  return { comparison: data || null, error, isLoading };
}