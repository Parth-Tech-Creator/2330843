// config/api.ts
export const API_ENDPOINTS = {
  AUTH:          '/api/auth',
  NOTIFICATIONS: '/api/notifications',
  LOGS:          '/api/logs',
  REGISTER:      '/api/register',
} as const;

export const PAGE_SIZE_OPTIONS      = [10, 20, 50] as const;
export const DEFAULT_PAGE_SIZE      = 10;
export const DEFAULT_PRIORITY_TOP_N = 10;
export const PRIORITY_TOP_N_OPTIONS = [5, 10, 20, 50] as const;