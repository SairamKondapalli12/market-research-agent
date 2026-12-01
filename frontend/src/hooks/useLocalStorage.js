import { useCallback, useEffect, useState } from "react";

export function useLocalStorage(key, initialValue) {
  const [stored, setStored] = useState(initialValue);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) setStored(JSON.parse(raw));
    } catch {}
  }, [key]);

  const setValue = useCallback(
    (value) => {
      try {
        const toStore = value instanceof Function ? value(stored) : value;
        setStored(toStore);
        if (typeof window !== "undefined") {
          window.localStorage.setItem(key, JSON.stringify(toStore));
        }
      } catch {}
    },
    [key, stored]
  );

  return [stored, setValue];
}