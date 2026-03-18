"use client";

import { useEffect } from "react";
import { useHeaderStore } from "@/store/headerStore";

export function usePageTitle(title: string) {
  const setTitle = useHeaderStore((s) => s.setTitle);
  useEffect(() => { setTitle(title); }, [title, setTitle]);
}
