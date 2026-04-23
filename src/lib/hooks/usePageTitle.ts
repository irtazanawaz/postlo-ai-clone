"use client";
import { useLayoutEffect } from "react";
import { useHeaderStore } from "@/lib/stores/headerStore";

export function usePageTitle(title: string, subtitle?: string) {
  const setTitle = useHeaderStore((s) => s.setTitle);
  const setSubtitle = useHeaderStore((s) => s.setSubtitle);
  useLayoutEffect(() => {
    setTitle(title);
    setSubtitle(subtitle ?? "");
  }, [title, subtitle, setTitle, setSubtitle]);
}
