"use client";

import { usePageTitle } from "@/lib/hooks/usePageTitle";

export function withPageTitle<T extends object>(
  title: string,
  Component: React.ComponentType<T>
) {
  function WithPageTitle(props: T) {
    usePageTitle(title);
    return <Component {...props} />;
  }
  WithPageTitle.displayName = `withPageTitle(${Component.displayName ?? Component.name})`;
  return WithPageTitle;
}
