'use client';

import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import apiClient from '@/lib/api';

interface User {
  id: string;
  username: string;
  email: string;
  createdAt: string;
  updatedAt?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (emailOrUsername: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  error: string | null;
  clearError: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps): JSX.Element {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const loadUser = async (): Promise<void> => {
      try {
        const token = apiClient.getAccessToken();
        if (token) {
          const currentUser = await apiClient.getCurrentUser();
          setUser(currentUser);
        }
      } catch (err) {
        console.error('Failed to load user:', err);
        apiClient.clearTokens();
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = useCallback(async (emailOrUsername: string, password: string): Promise<void> => {
    try {
      setError(null);
      const authData = await apiClient.login(emailOrUsername, password);
      setUser(authData.user);
    } catch (err: any) {
      const errorMsg = err.response?.data?.error || err.message || 'Login failed';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  }, []);

  const register = useCallback(async (username: string, email: string, password: string): Promise<void> => {
    try {
      setError(null);
      const authData = await apiClient.register(username, email, password);
      setUser(authData.user);
    } catch (err: any) {
      const errorMsg = err.response?.data?.error || err.message || 'Registration failed';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  }, []);

  const logout = useCallback(async (): Promise<void> => {
    try {
      setError(null);
      await apiClient.logout();
      setUser(null);
    } catch (err: any) {
      console.error('Logout error:', err);
      setUser(null);
      apiClient.clearTokens();
    }
  }, []);

  const refreshUser = useCallback(async (): Promise<void> => {
    try {
      setError(null);
      const token = apiClient.getAccessToken();
      if (token) {
        const currentUser = await apiClient.getCurrentUser();
        setUser(currentUser);
      }
    } catch (err: any) {
      console.error('Failed to refresh user:', err);
      apiClient.clearTokens();
      setUser(null);
    }
  }, []);

  const clearError = useCallback((): void => {
    setError(null);
  }, []);

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    refreshUser,
    error,
    clearError
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
