import useSWR from "swr";
import { activityService } from "@/services/activityService";

export function useActivity(options = {}) {
  const { refreshInterval = 30000 } = options;
  const { data, error, isLoading, mutate } = useSWR(
    "/activity",
    () => activityService.list({ limit: 100 }),
    { refreshInterval, revalidateOnFocus: true }
  );
  return { events: data || [], error, isLoading, refresh: mutate };
}