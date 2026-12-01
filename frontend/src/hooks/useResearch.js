import useSWR from "swr";
import { researchService } from "@/services/researchService";

export function useResearchList() {
  const { data, error, isLoading, mutate } = useSWR(
    "/research",
    () => researchService.list(),
    { refreshInterval: 5000 }
  );
  return { requests: data || [], error, isLoading, mutate };
}

export function useResearch(id) {
  const { data, error, isLoading, mutate } = useSWR(
    id ? `/research/${id}` : null,
    () => researchService.get(id),
    { refreshInterval: 3000 }
  );
  return { request: data, error, isLoading, mutate };
}