import { useEffect, useState } from "react";

export function useCommandPalette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onClose = () => setOpen(false);
    window.addEventListener("open-command-palette", onOpen);
    window.addEventListener("close-command-palette", onClose);
    return () => {
      window.removeEventListener("open-command-palette", onOpen);
      window.removeEventListener("close-command-palette", onClose);
    };
  }, []);

  return {
    open,
    setOpen,
    close: () => setOpen(false),
  };
}