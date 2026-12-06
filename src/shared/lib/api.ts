import axios from 'axios';
import { API_URL } from '@/config/constants';
import '@/shared/utils/error.util';

const api = axios.create({
  baseURL: API_URL
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (config.headers) {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // PRESERVE ON RETRY: Only generate if it doesn't exist
    if (!config.headers['X-Request-ID']) {
      if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        config.headers['X-Request-ID'] = crypto.randomUUID();
      }
    }
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

type UnauthorizedCallback = () => void;
let unauthorizedCallback: UnauthorizedCallback | null = null;

export const onUnauthorized = (callback: UnauthorizedCallback): void => {
  unauthorizedCallback = callback;
};

api.interceptors.response.use(
  (response) => {
    // CAPTURE BACKEND ID: Authoritative reference
    const reqId = response.headers['x-request-id'];
    if (reqId) {
      (response as typeof response & { requestId?: string }).requestId = reqId;
    }
    return response;
  },
  (error: import('axios').AxiosError & { requestId?: string }) => {
    const reqId = error.response?.headers?.['x-request-id'] || (error.response?.data as { requestId?: string })?.requestId;
    if (reqId) {
      error.requestId = reqId as string;
    }

    const requestUrl = (error.config?.url || '').split('?')[0];
    const requestMethod = (error.config?.method || '').toLowerCase();
    const responseData = error.response?.data as
      | { emailNotVerified?: boolean; message?: string }
      | undefined;

    const isUnverifiedSignInError =
      requestUrl.endsWith('/api/auth/signin') && Boolean(responseData?.emailNotVerified);

    // A wrong current password returns 401 from updateUserProfile while the JWT itself remains valid.
    // Revoked/invalid tokens still return 401 with distinct messages and must continue clearing auth.
    const isIncorrectCurrentPasswordError =
      requestUrl.endsWith('/api/auth/user') &&
      requestMethod === 'put' &&
      responseData?.message === 'Incorrect current password';

    if (
      error.response &&
      error.response.status === 401 &&
      !isUnverifiedSignInError &&
      !isIncorrectCurrentPasswordError
    ) {
      localStorage.removeItem('token');
      if (unauthorizedCallback) {
        unauthorizedCallback();
      }
    }
    return Promise.reject(error);
  }
);
export default api;
