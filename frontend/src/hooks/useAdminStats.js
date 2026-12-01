import useSWR from "swr";
import { adminService } from "@/services/adminService";

export function useAdminOverview() {
  const { data, error, isLoading, mutate } = useSWR(
    "/admin/overview",
    () => adminService.overview(),
    { refreshInterval: 15000 }
  );
  return { overview: data || null, error, isLoading, refresh: mutate };
}

export function useAdminSystemHealth() {
  const { data, error, isLoading, mutate } = useSWR(
    "/admin/system",
    () => adminService.systemHealth(),
    { refreshInterval: 30000 }
  );
  return { health: data || null, error, isLoading, refresh: mutate };
}

export function useAdminUsers() {
  const { data, error, isLoading, mutate } = useSWR(
    "/admin/users",
    () => adminService.listUsers(),
    { refreshInterval: 60000 }
  );
  return { users: data || [], error, isLoading, refresh: mutate };
}