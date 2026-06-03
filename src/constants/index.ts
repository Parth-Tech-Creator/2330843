// constants/index.ts
import { NotificationType } from '@/types';

export const NOTIFICATION_TYPE_WEIGHTS: Record<NotificationType, number> = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export const NOTIFICATION_TYPE_COLORS: Record<NotificationType, string> = {
  Placement: '#1976d2',
  Result: '#388e3c',
  Event: '#f57c00',
};

export const VIEWED_NOTIFICATIONS_KEY = 'campus_viewed_notifications';

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'priority', label: 'Priority First' },
  { value: 'type_asc', label: 'Type A-Z' },
  { value: 'type_desc', label: 'Type Z-A' },
] as const;

export const FILTER_OPTIONS = ['All', 'Placement', 'Result', 'Event'] as const;
