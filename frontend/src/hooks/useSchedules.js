import useSWR from "swr";
import { scheduleService } from "@/services/scheduleService";

export function useSchedules() {
  const { data, error, isLoading, mutate } = useSWR("/schedules", () =>
    scheduleService.list()
  );
  return { schedules: data || [], error, isLoading, mutate };
}