// services/notificationService.ts
import { API_ENDPOINTS } from '@/config/api';
import {
  Notification,
  NotificationsResponse,
  NotificationType,
  PriorityNotification,
} from '@/types';
import { tokenStorage } from '@/utils/tokenStorage';
import { Log } from '@/middleware/logger';
import { NOTIFICATION_TYPE_WEIGHTS } from '@/constants';

function getAuthHeaders(): Record<string, string> {
  const token = tokenStorage.getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export const notificationService = {
  /**
   * Fetch all notifications with optional query params.
   */
  getNotifications: async (params?: {
    page?: number;
    limit?: number;
    notification_type?: NotificationType;
  }): Promise<NotificationsResponse> => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.set('page', String(params.page));
    if (params?.limit) queryParams.set('limit', String(params.limit));
    if (params?.notification_type)
      queryParams.set('notification_type', params.notification_type);

    const queryString = queryParams.toString();
    const url = queryString
      ? `${API_ENDPOINTS.NOTIFICATIONS}?${queryString}`
      : API_ENDPOINTS.NOTIFICATIONS;

    await Log(
      'frontend',
      'info',
      'api',
      `Fetching notifications: ${url}`
    );

    const response = await fetch(url, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      await Log(
        'frontend',
        'error',
        'api',
        `Failed to fetch notifications: ${response.status}`
      );
      throw new Error(`Failed to fetch notifications: ${response.status}`);
    }

    const data: NotificationsResponse = await response.json();
    await Log(
      'frontend',
      'info',
      'api',
      `Fetched ${data.notifications.length} notifications successfully`
    );
    return data;
  },

  /**
   * Fetch notifications filtered by type.
   */
  getNotificationsByType: async (
    type: NotificationType
  ): Promise<NotificationsResponse> => {
    await Log(
      'frontend',
      'info',
      'api',
      `Fetching notifications by type: ${type}`
    );
    return notificationService.getNotifications({ notification_type: type });
  },

  /**
   * Fetch all notifications and compute priority ranking.
   * Priority = weight * 1000 + recency_score
   * Placement=3, Result=2, Event=1; newer = higher recency_score
   */
  getPriorityNotifications: async (
    topN: number = 10
  ): Promise<PriorityNotification[]> => {
    await Log(
      'frontend',
      'info',
      'api',
      `Computing priority inbox for top ${topN} notifications`
    );

    const data = await notificationService.getNotifications();
    const notifications = data.notifications;

    // Sort by weight (desc) then timestamp (desc)
    const withScore: PriorityNotification[] = notifications.map((n) => {
      const weight = NOTIFICATION_TYPE_WEIGHTS[n.Type] ?? 0;
      const recency = new Date(n.Timestamp).getTime();
      return {
        ...n,
        weight,
        priorityScore: weight * 1_000_000_000_000 + recency,
      };
    });

    const sorted = withScore.sort((a, b) => b.priorityScore - a.priorityScore);
    const topNotifications = sorted.slice(0, topN);

    await Log(
      'frontend',
      'info',
      'api',
      `Priority calculation complete. Top ${topN} selected from ${notifications.length} total`
    );

    return topNotifications;
  },

  /**
   * Get a single notification by ID from the full list.
   */
  getNotificationById: async (id: string): Promise<Notification | null> => {
    await Log(
      'frontend',
      'info',
      'api',
      `Fetching notification detail for ID: ${id}`
    );

    const data = await notificationService.getNotifications();
    const found = data.notifications.find((n) => n.ID === id) ?? null;

    if (!found) {
      await Log(
        'frontend',
        'warn',
        'api',
        `Notification not found for ID: ${id}`
      );
    }

    return found;
  },
};