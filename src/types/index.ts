// types/index.ts

export type NotificationType = 'Placement' | 'Result' | 'Event';

export interface Notification {
  ID: string;
  Type: NotificationType;
  Message: string;
  Timestamp: string;
}

export interface NotificationsResponse {
  notifications: Notification[];
}

export interface PaginatedNotifications {
  notifications: Notification[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export type SortOption =
  | 'newest'
  | 'oldest'
  | 'priority'
  | 'type_asc'
  | 'type_desc';

export type FilterOption = 'All' | NotificationType;

export interface NotificationFilters {
  type: FilterOption;
  search: string;
  sort: SortOption;
  page: number;
  limit: number;
}

export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal';
export type LogStack = 'frontend' | 'backend';
export type LogPackage =
  | 'api'
  | 'component'
  | 'hook'
  | 'page'
  | 'state'
  | 'style'
  | 'auth'
  | 'config'
  | 'middleware'
  | 'utils';

export interface LogPayload {
  stack: LogStack;
  level: LogLevel;
  package: LogPackage;
  message: string;
}

export interface AuthCredentials {
  email: string;
  name: string;
  rollNo: string;
  accessCode: string;
  clientID: string;
  clientSecret: string;
}

export interface AuthTokenResponse {
  token_type: string;
  access_token: string;
  expires_in: number;
}

export interface PriorityNotification extends Notification {
  priorityScore: number;
  weight: number;
}
