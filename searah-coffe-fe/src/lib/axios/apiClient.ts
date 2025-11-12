/**
 * * Berfungsi sebagai *single entry point* untuk komunikasi API
 * Semua reqeust (GET, POST, PATCH, DELETE) akan lewat instance ini
 *
 *
 * tujuan utama:
 * - set header default
 * - handle refresh token otomatis kalau access token expired
 * - hindari repetisi kode di tiap call API
 */
import { logout, refreshToken } from "@/features/auth/login/slices/authSlice";
import { store } from "@/stores/store";
import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

const ApiClient = axios.create({
  baseURL: baseUrl,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * TODO : REQUEST INTERCEPTOR
 * * Berfungsi untuk Inject Authorization header dengan access_token dari redux
 */

ApiClient.interceptors.request.use(
  (config) => {
    const state = store.getState().auth;
    const token = state.access_token;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

/**
 * TODO : RESPONSE INTERCEPTOR
 * * if the token is expired, automatically request a new access_token from refresh API
 */

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}
ApiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    // get original request untuk melakukan retry request
    const originalRequest = error.config as CustomAxiosRequestConfig;

    // guard for avoid infinite loop while 401

    if (
      !error.response ||
      error.response.status !== 401 ||
      originalRequest?.url?.includes("/auth/refresh") ||
      originalRequest?.url?.includes("/auth/login")
    ) {
      return Promise.reject(error);
    }

    // _retry => custom property, cara fixnya pada interface diatas
    if (!originalRequest._retry) {
      originalRequest._retry = true;

      try {
        //  request new token from Redux Thunk
        const resultAction = await store.dispatch(refreshToken());

        if (refreshToken.fulfilled.match(resultAction)) {
          const newToken = resultAction.payload.access_token;

          // update header & ulangi request sebelumnya
          originalRequest.headers.Authorization = `Bearer ${newToken}`;

          return ApiClient(originalRequest);
        } else {
          // if refresh token is failed, logout
          store.dispatch(logout());
        }
      } catch (error) {
        store.dispatch(logout());
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  },
);

export default ApiClient;
