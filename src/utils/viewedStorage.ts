// utils/viewedStorage.ts
import { VIEWED_NOTIFICATIONS_KEY } from '@/constants';

export const viewedStorage = {
  getViewed: (): Set<string> => {
    if (typeof window === 'undefined') return new Set();
    try {
      const raw = localStorage.getItem(VIEWED_NOTIFICATIONS_KEY);
      if (!raw) return new Set();
      return new Set(JSON.parse(raw) as string[]);
    } catch {
      return new Set();
    }
  },
  markViewed: (id: string): void => {
    if (typeof window === 'undefined') return;
    const viewed = viewedStorage.getViewed();
    viewed.add(id);
    localStorage.setItem(
      VIEWED_NOTIFICATIONS_KEY,
      JSON.stringify(Array.from(viewed))
    );
  },
  isViewed: (id: string): boolean => {
    return viewedStorage.getViewed().has(id);
  },
};
