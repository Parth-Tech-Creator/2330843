// state/notificationStore.ts
import { create } from 'zustand';
import {
  Notification,
  PriorityNotification,
  NotificationFilters,
  FilterOption,
  SortOption,
} from '@/types';
import { Log } from '@/middleware/logger';
import { viewedStorage } from '@/utils/viewedStorage';
import { DEFAULT_PAGE_SIZE, DEFAULT_PRIORITY_TOP_N } from '@/config/api';

interface NotificationState {
  // Data
  notifications: Notification[];
  priorityNotifications: PriorityNotification[];
  viewedIds: Set<string>;

  // UI State
  filters: NotificationFilters;
  priorityTopN: number;
  loading: boolean;
  error: string | null;

  // Actions
  setNotifications: (notifications: Notification[]) => void;
  setPriorityNotifications: (notifications: PriorityNotification[]) => void;
  markViewed: (id: string) => void;
  setFilter: (type: FilterOption) => void;
  setSearch: (query: string) => void;
  setSort: (sort: SortOption) => void;
  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
  setPriorityTopN: (n: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  initViewedIds: () => void;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],
  priorityNotifications: [],
  viewedIds: new Set(),

  filters: {
    type: 'All',
    search: '',
    sort: 'newest',
    page: 1,
    limit: DEFAULT_PAGE_SIZE,
  },

  priorityTopN: DEFAULT_PRIORITY_TOP_N,
  loading: false,
  error: null,

  setNotifications: (notifications) => {
    Log('frontend', 'debug', 'state', `Store: set ${notifications.length} notifications`);
    set({ notifications });
  },

  setPriorityNotifications: (priorityNotifications) => {
    Log('frontend', 'debug', 'state', `Store: set ${priorityNotifications.length} priority notifications`);
    set({ priorityNotifications });
  },

  markViewed: (id) => {
    viewedStorage.markViewed(id);
    const viewedIds = viewedStorage.getViewed();
    Log('frontend', 'info', 'state', `Notification marked as viewed: ${id}`);
    set({ viewedIds });
  },

  setFilter: (type) => {
    Log('frontend', 'info', 'state', `Filter changed to: ${type}`);
    set((s) => ({ filters: { ...s.filters, type, page: 1 } }));
  },

  setSearch: (search) => {
    Log('frontend', 'debug', 'state', `Search query updated: "${search}"`);
    set((s) => ({ filters: { ...s.filters, search, page: 1 } }));
  },

  setSort: (sort) => {
    Log('frontend', 'info', 'state', `Sort changed to: ${sort}`);
    set((s) => ({ filters: { ...s.filters, sort, page: 1 } }));
  },

  setPage: (page) => {
    Log('frontend', 'debug', 'state', `Page changed to: ${page}`);
    set((s) => ({ filters: { ...s.filters, page } }));
  },

  setLimit: (limit) => {
    Log('frontend', 'info', 'state', `Page limit changed to: ${limit}`);
    set((s) => ({ filters: { ...s.filters, limit, page: 1 } }));
  },

  setPriorityTopN: (priorityTopN) => {
    Log('frontend', 'info', 'state', `Priority top-N changed to: ${priorityTopN}`);
    set({ priorityTopN });
  },

  setLoading: (loading) => set({ loading }),

  setError: (error) => {
    if (error) Log('frontend', 'error', 'state', `Store error set: ${error}`);
    set({ error });
  },

  initViewedIds: () => {
    const viewedIds = viewedStorage.getViewed();
    set({ viewedIds });
  },
}));
