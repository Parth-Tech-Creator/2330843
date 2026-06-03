// services/authService.ts
import { API_ENDPOINTS } from '@/config/api';
import { AuthCredentials, AuthTokenResponse } from '@/types';
import { tokenStorage } from '@/utils/tokenStorage';
import { Log } from '@/middleware/logger';

export const authService = {
  /**
   * Obtain a Bearer token from the evaluation server.
   */
  authenticate: async (credentials: AuthCredentials): Promise<string> => {
    await Log('frontend', 'info', 'auth', 'Initiating authentication request');

    const response = await fetch(API_ENDPOINTS.AUTH, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const errText = await response.text();
      await Log(
        'frontend',
        'error',
        'auth',
        `Authentication failed: ${response.status} - ${errText}`
      );
      throw new Error(`Authentication failed: ${response.status}`);
    }

    const data: AuthTokenResponse = await response.json();
    tokenStorage.setToken(data.access_token);
    tokenStorage.setClientID(credentials.clientID);
    tokenStorage.setClientSecret(credentials.clientSecret);

    await Log('frontend', 'info', 'auth', 'Authentication successful - token stored');
    return data.access_token;
  },

  /**
   * Check if user currently has a valid token stored.
   */
  isAuthenticated: (): boolean => {
    return !!tokenStorage.getToken();
  },

  /**
   * Clear stored credentials.
   */
  logout: async (): Promise<void> => {
    await Log('frontend', 'info', 'auth', 'User logged out - clearing credentials');
    tokenStorage.clearAll();
  },
};
