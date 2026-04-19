import axios, { type AxiosError, type AxiosResponse } from "axios";
import {
  errorMessageFromResponseData,
  successMessageFromResponseData,
} from "@/utils/api-error-format";
import { clearAuthStorage, getToken } from "@/utils/token-storage";
import { notifyHttpError, notifyHttpSuccess } from "@/utils/toast-bridge";

export const http = axios.create({
  baseURL: "http://127.0.0.1:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

http.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

function maybeToastSuccess(response: AxiosResponse): void {
  if (response.config.skipSuccessToast) return;
  const msg = successMessageFromResponseData(response.data);
  if (msg) notifyHttpSuccess(msg);
}

http.interceptors.response.use(
  (response) => {
    maybeToastSuccess(response);
    return response;
  },
  (error: AxiosError) => {
    const status = error.response?.status;
    const cfg = error.config;

    if (!cfg?.skipErrorToast) {
      const raw = error.response?.data;
      let msg: string;
      if (raw !== undefined && raw !== null && typeof raw === "object") {
        msg = errorMessageFromResponseData(raw);
      } else if (typeof raw === "string" && raw.trim()) {
        msg = raw;
      } else {
        msg = error.message || "No se pudo contactar al servidor.";
      }
      notifyHttpError(msg);
    }

    if (status === 401) {
      clearAuthStorage();
      const path = window.location.pathname;
      if (!path.startsWith("/login") && !path.startsWith("/register")) {
        window.location.assign("/login");
      }
    }
    return Promise.reject(error);
  },
);
