"use client";

import { usePageTitle } from "@/lib/hooks/usePageTitle";

export function withPageTitle<T extends object>(
  title: string,
  Component: React.ComponentType<T>,
  subtitle?: string,
) {
  function WithPageTitle(props: T) {
    usePageTitle(title, subtitle);
    return <Component {...props} />;
  }
  WithPageTitle.displayName = `withPageTitle(${Component.displayName ?? Component.name})`;
  return WithPageTitle;
}
