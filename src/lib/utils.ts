import { twMerge } from "tailwind-merge";
import { ApiError } from "@/lib/api";

type ClassValue =
  | string
  | number
  | bigint
  | boolean
  | undefined
  | null
  | ClassValue[]
  | Record<string, boolean | undefined | null>;

function clsx(...args: ClassValue[]): string {
  return args
    .flat(Infinity as 1)
    .filter(Boolean)
    .map((arg) => {
      if (typeof arg === "string" || typeof arg === "number")
        return String(arg);
      if (typeof arg === "object" && arg !== null) {
        return Object.entries(arg as Record<string, unknown>)
          .filter(([, v]) => Boolean(v))
          .map(([k]) => k)
          .join(" ");
      }
      return "";
    })
    .filter(Boolean)
    .join(" ");
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(...inputs));
}

export function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiError) {
    return error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return fallback;
}
