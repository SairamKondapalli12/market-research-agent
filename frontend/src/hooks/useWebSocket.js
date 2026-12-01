import { useEffect, useRef, useState } from "react";

/**
 * WebSocket hook. The backend does not currently expose a WS endpoint,
 * so this hook safely returns a disconnected state. When a WS endpoint
 * is added, set NEXT_PUBLIC_WS_URL and this hook will connect.
 */
export function useWebSocket(url) {
  const [messages, setMessages] = useState([]);
  const [connected, setConnected] = useState(false);
  const wsRef = useRef(null);

  useEffect(() => {
    if (!url || typeof window === "undefined") return;

    let ws;
    try {
      ws = new WebSocket(url);
      wsRef.current = ws;
    } catch {
      return;
    }

    ws.onopen = () => setConnected(true);
    ws.onclose = () => setConnected(false);
    ws.onerror = () => setConnected(false);
    ws.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data);
        setMessages((prev) => [...prev, parsed]);
      } catch {
        setMessages((prev) => [...prev, { raw: event.data }]);
      }
    };

    return () => {
      try {
        ws.close();
      } catch {}
    };
  }, [url]);

  return { messages, connected };
}