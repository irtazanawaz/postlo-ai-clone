"use client";

import type { AxiosRequestConfig } from "axios";
import useSWR, { type SWRConfiguration, type SWRResponse } from "swr";
import useSWRMutation, { type SWRMutationConfiguration, type SWRMutationResponse } from "swr/mutation";
import { swrFetcher, swrMutationFetcher, type ApiError } from "./request";

export function useApiSWR<TResponse = unknown>(
  url: string | null,
  config?: AxiosRequestConfig,
  swrConfig?: SWRConfiguration<TResponse, ApiError>
): SWRResponse<TResponse, ApiError> {
  const key = url ? (config ? ([url, config] as const) : url) : null;
  return useSWR<TResponse, ApiError>(key, swrFetcher, swrConfig);
}

export function useApiMutation<TResponse = unknown, TArg extends AxiosRequestConfig = AxiosRequestConfig>(
  url: string,
  swrConfig?: SWRMutationConfiguration<TResponse, ApiError, string, TArg>
): SWRMutationResponse<TResponse, ApiError, string, TArg> {
  return useSWRMutation<TResponse, ApiError, string, TArg>(url, swrMutationFetcher, swrConfig);
}
