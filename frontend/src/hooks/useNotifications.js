import useSWR from "swr";
import api from "@/services/api";

const fetcher = (url) => api.get(url).then((r) => r.data);

export function useNotifications(options = {}) {
  const { refreshInterval = 30000 } = options;

  const { data, error, isLoading, mutate } = useSWR(
    "/notifications",
    fetcher,
    {
      refreshInterval,
      revalidateOnFocus: false,
      shouldRetryOnError: false,
      onError: () => {},
    }
  );

  const markRead = async (id) => {
    try {
      await api.post(`/notifications/${id}/read`);
      mutate();
    } catch {
      /* silent */
    }
  };

  const markAllRead = async () => {
    try {
      await api.post("/notifications/read-all");
      mutate();
    } catch {
      /* silent */
    }
  };

  const unread = (data || []).filter((n) => !n.is_read).length;

  return {
    notifications: data || [],
    unread,
    isLoading,
    error,
    markRead,
    markAllRead,
    refresh: mutate,
  };
}