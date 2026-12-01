import useSWR from "swr";
import { competitorService } from "@/services/competitorService";

export function useCompetitors(requestId) {
  const key = requestId ? `/competitors?request_id=${requestId}` : "/competitors";
  const { data, error, isLoading, mutate } = useSWR(
    key,
    () => competitorService.list(requestId)
  );
  return { competitors: data || [], error, isLoading, mutate };
}

export function useCompetitor(id) {
  const { data, error, isLoading } = useSWR(
    id ? `/competitors/${id}` : null,
    () => competitorService.get(id)
  );
  return { competitor: data, error, isLoading };
}