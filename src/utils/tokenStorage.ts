// utils/tokenStorage.ts

const TOKEN_KEY = 'campus_access_token';
const CLIENT_ID_KEY = 'campus_client_id';
const CLIENT_SECRET_KEY = 'campus_client_secret';

export const tokenStorage = {
  getToken: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(TOKEN_KEY);
  },
  setToken: (token: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(TOKEN_KEY, token);
  },
  removeToken: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(TOKEN_KEY);
  },
  getClientID: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(CLIENT_ID_KEY);
  },
  setClientID: (id: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(CLIENT_ID_KEY, id);
  },
  getClientSecret: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(CLIENT_SECRET_KEY);
  },
  setClientSecret: (secret: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(CLIENT_SECRET_KEY, secret);
  },
  clearAll: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(CLIENT_ID_KEY);
    localStorage.removeItem(CLIENT_SECRET_KEY);
  },
};
