import { useEffect } from "react";
import { useHeaderStore } from "@/lib/stores/headerStore";

export function useBackButton(onBack: (() => void) | null) {
  const setOnBack = useHeaderStore((s) => s.setOnBack);

  useEffect(() => {
    setOnBack(onBack);
    return () => setOnBack(null);
  }, [onBack, setOnBack]);
}
