import axios, { AxiosHeaders, type AxiosInstance } from "axios";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export type GetAccessToken = () => Promise<string | null> | string | null;

let _getToken: GetAccessToken | undefined;

export function setTokenGetter(fn: GetAccessToken) {
  _getToken = fn;
}

let _backendJwt: string | null = null;

export function setBackendJwt(jwt: string) {
  _backendJwt = jwt;
}

export function getBackendJwt(): string | null {
  return _backendJwt;
}

export function clearBackendJwt() {
  _backendJwt = null;
}

export function createApiClient(
  getAccessToken?: GetAccessToken,
): AxiosInstance {
  const client = axios.create({
    baseURL: API_BASE_URL,
    headers: { "Content-Type": "application/json" },
    timeout: 15000,
  });

  client.interceptors.request.use(async (config) => {
    const token = _backendJwt ?? (await (getAccessToken ?? _getToken)?.());
    if (token) {
      config.headers = AxiosHeaders.from(config.headers).set(
        "Authorization",
        `Bearer ${token}`,
      );
    }
    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(error),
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
