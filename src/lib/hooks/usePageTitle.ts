"use client";
import { useLayoutEffect } from "react";
import { useHeaderStore } from "@/lib/stores/headerStore";

export function usePageTitle(title: string) {
  const setTitle = useHeaderStore((s) => s.setTitle);
  useLayoutEffect(() => { setTitle(title); }, [title, setTitle]);
}
