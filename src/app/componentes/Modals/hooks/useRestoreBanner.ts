import { useEffect, useState } from "react";
import { RESTORE_BANNER_MS } from "@/app/lib/constants";
import { RestoreBannerState } from "../types/modals.types";

const useRestoreBanner = (): RestoreBannerState => {
  const [open, setOpen] = useState<boolean>(true);
  const [running, setRunning] = useState<boolean>(false);

  useEffect(() => {
    const start = window.requestAnimationFrame(() => setRunning(true));
    const timer = window.setTimeout(() => setOpen(false), RESTORE_BANNER_MS);
    return () => {
      window.cancelAnimationFrame(start);
      window.clearTimeout(timer);
    };
  }, []);

  return { open, running, close: () => setOpen(false) };
};

export default useRestoreBanner;
