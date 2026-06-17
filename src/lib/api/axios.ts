import axios, { type AxiosInstance } from "axios";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const AUTH_COOKIE = "auth";
const MAX_AGE = 30 * 24 * 60 * 60;

function getAuthToken(): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(/(?:^|;\s*)auth=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : undefined;
}


export function extractAndSetAuthCookie(headers: Record<string, unknown>): void {
  if (typeof document === "undefined") return;
  const jwt = headers[AUTH_COOKIE] as string | undefined;
  if (!jwt) return;
  const isSecure = window.location.protocol === "https:";
  const flags = isSecure ? "; SameSite=None; Secure" : "; SameSite=Lax";
  document.cookie = `${AUTH_COOKIE}=${jwt}; path=/; max-age=${MAX_AGE}${flags}`;
}

export function clearAuthCookie(): void {
  if (typeof document === "undefined") return;
  const isSecure = window.location.protocol === "https:";
  const flags = isSecure ? "; SameSite=None; Secure" : "; SameSite=Lax";
  document.cookie = `${AUTH_COOKIE}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT${flags}`;
}

const baseConfig = {
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
};

const apiClient: AxiosInstance = axios.create({
  ...baseConfig,
  withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      clearAuthCookie();
      window.location.href = "/sign-in";
    }
    return Promise.reject(error);
  },
);

export default apiClient;

export const publicClient: AxiosInstance = axios.create(baseConfig);
