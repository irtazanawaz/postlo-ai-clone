import axios, { type AxiosRequestConfig } from "axios";
import apiClient from "./axios";

interface ApiErrorOptions<TData = unknown> {
  status?: number;
  data?: TData;
  url?: string;
  method?: string;
  cause?: unknown;
}

export class ApiError<TData = unknown> extends Error {
  readonly status?: number;
  readonly data?: TData;
  readonly url?: string;
  readonly method?: string;

  constructor(message: string, opts: ApiErrorOptions<TData> = {}) {
    super(message);
    this.name   = "ApiError";
    this.status = opts.status;
    this.data   = opts.data;
    this.url    = opts.url;
    this.method = opts.method;
    (this as { cause?: unknown }).cause = opts.cause;
  }
}

function pickErrorMessage(data: unknown): string | undefined {
  if (!data || typeof data !== "object") return undefined;
  const d = data as Record<string, unknown>;
  if (typeof d.message === "string" && d.message.trim()) return d.message.trim();
  if (typeof d.error   === "string" && d.error.trim())   return d.error.trim();
  return undefined;
}

function normalizeError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const status  = error.response?.status;
    const data    = error.response?.data as unknown;
    const message =
      pickErrorMessage(data) ??
      error.message ??
      (status ? `Request failed with status ${status}` : "Request failed");

    return new ApiError(message, {
      status,
      data,
      url:    error.config?.url,
      method: error.config?.method,
      cause:  error,
    });
  }

  if (error instanceof Error) return new ApiError(error.message, { cause: error });
  return new ApiError("An unexpected error occurred", { cause: error });
}

export async function apiRequest<TResponse>(
  config: AxiosRequestConfig
): Promise<TResponse> {
  try {
    const response = await apiClient.request<TResponse>(config);
    return response.data;
  } catch (error) {
    throw normalizeError(error);
  }
}

export async function apiGet<TResponse>(
  url: string,
  config?: AxiosRequestConfig
): Promise<TResponse> {
  return apiRequest<TResponse>({ ...config, url, method: "GET" });
}

export async function fetcher<TResponse = unknown>(
  url: string,
  config?: AxiosRequestConfig
): Promise<TResponse> {
  return apiGet<TResponse>(url, config);
}

export async function mutationFetcher<
  TResponse = unknown,
  TArg extends AxiosRequestConfig = AxiosRequestConfig,
>(url: string, { arg }: { arg: TArg }): Promise<TResponse> {
  return apiRequest<TResponse>({ ...arg, url, method: arg.method ?? "POST" });
}
