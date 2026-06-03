// hooks/useNotifications.ts
import { useCallback, useEffect, useMemo } from 'react';
import { useNotificationStore } from '@/state/notificationStore';
import { notificationService } from '@/services/notificationService';
import { Log } from '@/middleware/logger';
import { Notification, SortOption } from '@/types';
import { NOTIFICATION_TYPE_WEIGHTS } from '@/constants';

function sortNotifications(notifications: Notification[], sort: SortOption): Notification[] {
  const arr = [...notifications];
  switch (sort) {
    case 'newest':
      return arr.sort((a, b) => new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime());
    case 'oldest':
      return arr.sort((a, b) => new Date(a.Timestamp).getTime() - new Date(b.Timestamp).getTime());
    case 'priority':
      return arr.sort((a, b) => {
        const wa = NOTIFICATION_TYPE_WEIGHTS[a.Type] ?? 0;
        const wb = NOTIFICATION_TYPE_WEIGHTS[b.Type] ?? 0;
        if (wb !== wa) return wb - wa;
        return new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime();
      });
    case 'type_asc':
      return arr.sort((a, b) => a.Type.localeCompare(b.Type));
    case 'type_desc':
      return arr.sort((a, b) => b.Type.localeCompare(a.Type));
    default:
      return arr;
  }
}

export function useNotifications() {
  const store = useNotificationStore();

  const fetchAll = useCallback(async () => {
    store.setLoading(true);
    store.setError(null);
    await Log('frontend', 'info', 'hook', 'useNotifications: fetching all notifications');
    try {
      const data = await notificationService.getNotifications();
      store.setNotifications(data.notifications);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      store.setError(msg);
      await Log('frontend', 'error', 'hook', `useNotifications: fetch failed - ${msg}`);
    } finally {
      store.setLoading(false);
    }
  }, []);

  useEffect(() => {
    store.initViewedIds();
    fetchAll();
  }, []);

  // Compute filtered + sorted + paginated notifications
  const { notifications, filters, viewedIds } = store;

  const filtered = useMemo(() => {
    let result = notifications;

    // Filter by type
    if (filters.type !== 'All') {
      result = result.filter((n) => n.Type === filters.type);
    }

    // Filter by search
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (n) =>
          n.Message.toLowerCase().includes(q) ||
          n.Type.toLowerCase().includes(q)
      );
    }

    return result;
  }, [notifications, filters.type, filters.search]);

  const sorted = useMemo(
    () => sortNotifications(filtered, filters.sort),
    [filtered, filters.sort]
  );

  const totalPages = Math.max(1, Math.ceil(sorted.length / filters.limit));

  const paginated = useMemo(() => {
    const start = (filters.page - 1) * filters.limit;
    return sorted.slice(start, start + filters.limit);
  }, [sorted, filters.page, filters.limit]);

  // Stats
  const stats = useMemo(() => {
    const total = notifications.length;
    const placement = notifications.filter((n) => n.Type === 'Placement').length;
    const result = notifications.filter((n) => n.Type === 'Result').length;
    const event = notifications.filter((n) => n.Type === 'Event').length;
    const unread = notifications.filter((n) => !viewedIds.has(n.ID)).length;
    return { total, placement, result, event, unread };
  }, [notifications, viewedIds]);

  const recent = useMemo(
    () => sortNotifications(notifications, 'newest').slice(0, 5),
    [notifications]
  );

  return {
    notifications: paginated,
    allNotifications: notifications,
    sorted,
    totalPages,
    total: sorted.length,
    stats,
    recent,
    loading: store.loading,
    error: store.error,
    filters: store.filters,
    viewedIds: store.viewedIds,
    setFilter: store.setFilter,
    setSearch: store.setSearch,
    setSort: store.setSort,
    setPage: store.setPage,
    setLimit: store.setLimit,
    markViewed: store.markViewed,
    refetch: fetchAll,
  };
}
