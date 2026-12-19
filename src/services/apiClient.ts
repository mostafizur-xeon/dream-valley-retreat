import axios, { isAxiosError } from "axios";
import { useAuthStore } from "@/store/authStore";
import { ApiError } from "@/utils/api-error";
import { clearAuthCookie } from "@/utils/auth-cookie";
import {
  login as loginUrl,
  setPassword as setPasswordUrl,
} from "@/constant/apiEndpoints";
import { RESET_PASSWORD_TOKEN_KEY } from "@/constant/constant";
import {
  ApiErrorResponse,
  ApiResponse,
  HttpMethod,
  RequestBody,
} from "@/types/types";
import { ROUTES } from "@/constant/routes";

const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  // timeout: 10000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

let isHandlingUnauthorized = false;

async function handleUnauthorized() {
  if (isHandlingUnauthorized) return;
  isHandlingUnauthorized = true;

  try {
    useAuthStore.getState().logout();
    await clearAuthCookie();

    window.location.href = ROUTES.LOGIN;
  } catch {
  } finally {
    isHandlingUnauthorized = false;
  }
}

http.interceptors.request.use((config) => {
  if (typeof window === "undefined") return config;
  if (config.headers.Authorization) return config;

  if (config.url?.endsWith(setPasswordUrl)) {
    const resetToken = sessionStorage.getItem(RESET_PASSWORD_TOKEN_KEY);
    if (resetToken) config.headers.Authorization = `Bearer ${resetToken}`;
    return config;
  }

  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

http.interceptors.response.use(
  (res) => res,
  (error) => {
    const isUnauthorized = error.response?.status === 401;
    const isLoginRequest = error.config?.url?.endsWith(loginUrl);

    if (isUnauthorized && !isLoginRequest && typeof window !== "undefined") {
      void handleUnauthorized();
    }

    return Promise.reject(error);
  },
);

type RequestOptions = {
  params?: Record<string, string>;
  headers?: Record<string, string>;
};

async function apiRequest<T>(
  method: HttpMethod,
  url: string,
  body?: RequestBody,
  options?: RequestOptions,
): Promise<ApiResponse<T>> {
  try {
    const response = await http.request<ApiResponse<T>>({
      method,
      url,
      data: body,
      params: options?.params,
      headers: options?.headers,
    });

    return response.data;
  } catch (error: unknown) {
    if (!isAxiosError<ApiErrorResponse>(error)) {
      throw new ApiError("Something went wrong. Please try again.", 0);
    }

    if (!error.response) {
      throw new ApiError(
        "Unable to connect to the server. Please try again.",
        0,
      );
    }

    const data = error.response.data;

    const message =
      data?.errors?.[0]?.message ||
      data?.message ||
      data?.error ||
      "Something went wrong. Please try again.";

    throw new ApiError(message, error.response.status);
  }
}

export const apiGet = <T = unknown>(
  url: string,
  params?: Record<string, string>,
) => apiRequest<T>("GET", url, undefined, { params });

export const apiPost = <T = unknown>(
  url: string,
  body?: RequestBody,
  options?: RequestOptions,
) => apiRequest<T>("POST", url, body, options);

export const apiPut = <T = unknown>(
  url: string,
  body?: RequestBody,
  options?: RequestOptions,
) => apiRequest<T>("PUT", url, body, options);

export const apiPatch = <T = unknown>(
  url: string,
  body?: RequestBody,
  options?: RequestOptions,
) => apiRequest<T>("PATCH", url, body, options);

export const apiDelete = <T = unknown>(url: string, options?: RequestOptions) =>
  apiRequest<T>("DELETE", url, undefined, options);

export async function apiGetBlob(
  url: string,
  params?: Record<string, string>,
): Promise<Blob> {
  try {
    const response = await http.get<Blob>(url, {
      params,
      responseType: "blob",
    });

    return response.data;
  } catch (error: unknown) {
    if (!isAxiosError(error)) {
      throw new ApiError("Something went wrong. Please try again.", 0);
    }

    if (!error.response) {
      throw new ApiError(
        "Unable to connect to the server. Please try again.",
        0,
      );
    }

    let message = "Could not download the file. Please try again.";

    try {
      if (error.response.data instanceof Blob) {
        const parsed = JSON.parse(
          await error.response.data.text(),
        ) as ApiErrorResponse;

        message =
          parsed?.errors?.[0]?.message ||
          parsed?.message ||
          parsed?.error ||
          message;
      }
    } catch {}

    throw new ApiError(message, error.response.status);
  }
}
