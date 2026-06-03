// hooks/usePriorityNotifications.ts
import { useCallback, useEffect } from 'react';
import { useNotificationStore } from '@/state/notificationStore';
import { notificationService } from '@/services/notificationService';
import { Log } from '@/middleware/logger';

export function usePriorityNotifications() {
  const store = useNotificationStore();

  const fetchPriority = useCallback(async (topN: number) => {
    store.setLoading(true);
    store.setError(null);
    await Log('frontend', 'info', 'hook', `usePriorityNotifications: fetching top ${topN}`);
    try {
      const data = await notificationService.getPriorityNotifications(topN);
      store.setPriorityNotifications(data);
      await Log('frontend', 'info', 'hook', `Priority inbox loaded with ${data.length} notifications`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      store.setError(msg);
      await Log('frontend', 'error', 'hook', `Priority fetch failed: ${msg}`);
    } finally {
      store.setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPriority(store.priorityTopN);
  }, [store.priorityTopN]);

  const setTopN = (n: number) => {
    store.setPriorityTopN(n);
  };

  return {
    priorityNotifications: store.priorityNotifications,
    topN: store.priorityTopN,
    loading: store.loading,
    error: store.error,
    viewedIds: store.viewedIds,
    markViewed: store.markViewed,
    setTopN,
    refetch: () => fetchPriority(store.priorityTopN),
  };
}
