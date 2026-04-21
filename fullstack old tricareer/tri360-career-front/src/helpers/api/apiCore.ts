import axios, { AxiosRequestConfig, AxiosError } from 'axios';
import Keycloak from 'keycloak-js';
import config from '../../config';

// =======================================================
// 1) KEYCLOAK INSTANCE
// =======================================================
const keycloak = new Keycloak({
  url: config.KC_URL,
  realm: config.KC_REALM,
  clientId: config.KC_CLIENT_ID,
});

// =======================================================
// 2) TOKEN HELPER
// =======================================================
async function getValidToken(): Promise<string | null> {
  if (!keycloak.authenticated) return null;

  try {
    await keycloak.updateToken(30);
    return keycloak.token ?? null;
  } catch {
    keycloak.logout();
    return null;
  }
}

// =======================================================
// 3) AXIOS CONFIG
// =======================================================
axios.defaults.baseURL = config.API_BK;
axios.defaults.timeout = 15000;

// =======================================================
// 4) REQUEST INTERCEPTOR
// =======================================================
axios.interceptors.request.use(
  async (reqConfig: AxiosRequestConfig) => {
    const token = await getValidToken();

    if (token) {
      reqConfig.headers = reqConfig.headers ?? {};
      reqConfig.headers.Authorization = `Bearer ${token}`;
    }

    return reqConfig;
  },
  (error) => Promise.reject(error)
);

// =======================================================
// 5) RESPONSE INTERCEPTOR
// =======================================================
axios.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const status = error?.response?.status;
    const originalRequest: any = error?.config;

    if (!status) return Promise.reject(error);

    // ================= 401 =================
    if (status === 401) {
      if (originalRequest?._retry) {
        window.location.href = '/unauthorized';
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      if (!keycloak.authenticated) {
        keycloak.login();
        return;
      }

      try {
        const refreshed = await keycloak.updateToken(0);

        if (refreshed && keycloak.token) {
          originalRequest.headers = originalRequest.headers ?? {};
          originalRequest.headers.Authorization = `Bearer ${keycloak.token}`;
          return axios(originalRequest);
        }
      } catch {
        // ignore
      }

      window.location.href = '/unauthorized';
      return Promise.reject(error);
    }

    // ================= 403 =================
    if (status === 403) {
      window.location.href = '/access-denied';
      return Promise.reject(error);
    }

    // ================= OTHER ERRORS =================
    let message: string;

    switch (status) {
      case 404:
        message = 'Data not found';
        break;
      case 500:
        message = 'Internal server error';
        break;
      default:
        message =
          (error.response?.data as any)?.message ||
          error.message ||
          'Unknown error';
    }

    return Promise.reject({ message, status });
  }
);

// =======================================================
// 6) DATE HELPER (FIX YOUR ERROR HERE)
// =======================================================
export const formatDateTime = (date: Date | string) => {
  const d = new Date(date);

  if (isNaN(d.getTime())) return '';

  return d.toLocaleString();
};

// =======================================================
// 7) API CORE CLASS
// =======================================================
class APICore {
  get = (url: string, params?: any) => axios.get(url, { params });

  post = (url: string, data: any) => axios.post(url, data);

  put = (url: string, data: any) => axios.put(url, data);

  patch = (url: string, data: any) => axios.patch(url, data);

  delete = (url: string) => axios.delete(url);

  getById = (url: string, id: number | string) =>
    axios.get(`${url}/${id}`);

  deleteById = (url: string, id: number | string) =>
    axios.delete(`${url}/${id}`);

  upload = (url: string, formData: FormData) =>
    axios.post(url, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

  getFile = (url: string, params?: any) => {
    const query = params
      ? '?' +
        Object.keys(params)
          .map((k) => `${k}=${params[k]}`)
          .join('&')
      : '';

    return axios.get(`${url}${query}`, {
      responseType: 'blob',
    });
  };

  getMultiple = (urls: string[], params?: any) => {
    const query = params
      ? '?' +
        Object.keys(params)
          .map((k) => `${k}=${params[k]}`)
          .join('&')
      : '';

    return axios.all(urls.map((url) => axios.get(`${url}${query}`)));
  };

  // ================= AUTH =================
  isUserAuthenticated = () => !!keycloak.authenticated;

  getCurrentUserInfo = () => {
    const parsed: any = keycloak.tokenParsed || {};

    const realmRoles: string[] = parsed?.realm_access?.roles || [];

    const apiRoles: string[] =
      parsed?.resource_access?.[config.KC_API_CLIENT_ID]?.roles || [];

    return {
      id: parsed.sub,
      firstName: parsed.given_name || '',
      lastName: parsed.family_name || '',
      username: parsed.preferred_username || '',
      email: parsed.email,
      roles: [...realmRoles, ...apiRoles],
    };
  };

  logout = () => keycloak.logout();
}

// =======================================================
// EXPORTS
// =======================================================
export { APICore, keycloak };