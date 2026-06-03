// middleware/logger.ts
import { API_ENDPOINTS } from '@/config/api';
import { LogLevel, LogStack, LogPackage } from '@/types';
import { tokenStorage } from '@/utils/tokenStorage';

/**
 * Central logging function. Makes a POST to the evaluation log API on every call.
 * Signature: Log(stack, level, package, message)
 */
export async function Log(
  stack: LogStack,
  level: LogLevel,
  pkg: LogPackage,
  message: string
): Promise<void> {
  // Always emit to console for local visibility
  const consoleMethod =
    level === 'fatal' || level === 'error'
      ? 'error'
      : level === 'warn'
      ? 'warn'
      : level === 'debug'
      ? 'debug'
      : 'info';

  console[consoleMethod](`[${stack}][${level}][${pkg}] ${message}`);

  try {
    const token = tokenStorage.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    await fetch(API_ENDPOINTS.LOGS, {
      method: 'POST',
      headers,
      body: JSON.stringify({ stack, level, package: pkg, message }),
    });
  } catch (err) {
    // Silently fail — logging must never crash the app
    console.error('[logger] Failed to send log to server:', err);
  }
}
