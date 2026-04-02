import axios, { type AxiosRequestConfig } from "axios";
import apiClient from "./axios";

export class ApiError<TData = unknown> extends Error {
  status?: number;
  data?: TData;
  url?: string;
  method?: string;

  constructor(
    message: string,
    opts: { status?: number; data?: TData; url?: string; method?: string; cause?: unknown } = {}
  ) {
    super(message);
    this.name = "ApiError";
    this.status = opts.status;
    this.data = opts.data;
    this.url = opts.url;
    this.method = opts.method;
    (this as { cause?: unknown }).cause = opts.cause;
  }
}

function toApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const data = error.response?.data as unknown;
    const d = data && typeof data === "object" ? (data as Record<string, unknown>) : null;
    const message =
      (typeof d?.message === "string" && d.message.trim()) ||
      (typeof d?.error === "string" && d.error.trim()) ||
      error.message ||
      (status ? `Request failed with status ${status}` : "Request failed");

    return new ApiError(message, { status, data, url: error.config?.url, method: error.config?.method, cause: error });
  }

  if (error instanceof Error) return new ApiError(error.message, { cause: error });
  return new ApiError("Request failed", { cause: error });
}

export async function apiRequest<TResponse>(config: AxiosRequestConfig): Promise<TResponse> {
  try {
    const res = await apiClient.request<TResponse>(config);
    return res.data;
  } catch (error) {
    throw toApiError(error);
  }
}

export async function apiGet<TResponse>(url: string, config?: AxiosRequestConfig): Promise<TResponse> {
  return apiRequest<TResponse>({ ...config, url, method: "GET" });
}

export async function swrFetcher<TResponse = unknown>(url: string, config?: AxiosRequestConfig): Promise<TResponse> {
  return apiGet<TResponse>(url, config);
}

export async function swrMutationFetcher<TResponse = unknown, TArg extends AxiosRequestConfig = AxiosRequestConfig>(
  url: string,
  { arg }: { arg: TArg }
): Promise<TResponse> {
  return apiRequest<TResponse>({ ...arg, url, method: arg?.method ?? "POST" });
}
