import { useEffect } from "react";

export function useKeyboardShortcut(combo, callback, enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    const handler = (e) => {
      const parts = combo.toLowerCase().split("+");
      const key = parts[parts.length - 1];
      const needCmd = parts.includes("cmd") || parts.includes("meta");
      const needCtrl = parts.includes("ctrl");
      const needShift = parts.includes("shift");
      const needAlt = parts.includes("alt");

      const modCmd = e.metaKey;
      const modCtrl = e.ctrlKey;
      const modShift = e.shiftKey;
      const modAlt = e.altKey;

      if (
        e.key.toLowerCase() === key &&
        (!needCmd || modCmd) &&
        (!needCtrl || modCtrl) &&
        (!needShift || modShift) &&
        (!needAlt || modAlt)
      ) {
        e.preventDefault();
        callback(e);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [combo, callback, enabled]);
}