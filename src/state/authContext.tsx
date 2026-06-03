// state/authContext.tsx
'use client';
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authService } from '@/services/authService';
import { AuthCredentials } from '@/types';
import { Log } from '@/middleware/logger';

interface AuthContextValue {
  isAuthenticated: boolean;
  isAuthLoading: boolean;
  login: (credentials: AuthCredentials) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    const authenticated = authService.isAuthenticated();
    setIsAuthenticated(authenticated);
    setIsAuthLoading(false);
    Log(
      'frontend',
      'info',
      'auth',
      `Auth context initialized. Authenticated: ${authenticated}`
    );
  }, []);

  const login = async (credentials: AuthCredentials) => {
    setIsAuthLoading(true);
    try {
      await authService.authenticate(credentials);
      setIsAuthenticated(true);
      await Log('frontend', 'info', 'auth', 'Login successful');
    } finally {
      setIsAuthLoading(false);
    }
  };

  const logout = async () => {
    await authService.logout();
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, isAuthLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
