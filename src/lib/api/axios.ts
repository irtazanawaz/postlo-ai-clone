import axios, { AxiosHeaders, type AxiosInstance } from "axios";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export type GetAccessToken = () => Promise<string | null> | string | null;

let _getToken: GetAccessToken | undefined;

/** Called once from AuthSync to wire Clerk's getToken into every request. */
export function setTokenGetter(fn: GetAccessToken) {
  _getToken = fn;
}

export function createApiClient(getAccessToken?: GetAccessToken): AxiosInstance {
  const client = axios.create({
    baseURL: API_BASE_URL,
    headers: { "Content-Type": "application/json" },
    timeout: 15000,
  });

  client.interceptors.request.use(async (config) => {
    const token = await (getAccessToken ?? _getToken)?.();
    if (token) {
      config.headers = AxiosHeaders.from(config.headers).set("Authorization", `Bearer ${token}`);
    }
    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(error)
  );

  return client;
}

const apiClient = createApiClient();
export default apiClient;

/** No Authorization header — use for public endpoints like /auth/register. */
export const publicClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});
