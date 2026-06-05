import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { apiRequest, loginRequest } from '../api/client';
import { User } from '../types';

type AuthContextValue = {
  token: string | null;
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (fullName: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/**
 * Stores authentication state and exposes login, register and logout actions.
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Loads a saved token from local storage when the app starts.
   */
  async function bootstrap() {
    const savedToken = await AsyncStorage.getItem('token');
    if (savedToken) {
      setToken(savedToken);
      try {
        const profile = await apiRequest<User>('/auth/me', { token: savedToken });
        setUser(profile);
      } catch {
        await AsyncStorage.removeItem('token');
        setToken(null);
      }
    }
    setIsLoading(false);
  }

  useEffect(() => {
    bootstrap();
  }, []);

  /**
   * Authenticates an existing user and stores the JWT token.
   */
  async function login(email: string, password: string) {
    const response = await loginRequest(email, password);
    await AsyncStorage.setItem('token', response.access_token);
    setToken(response.access_token);
    const profile = await apiRequest<User>('/auth/me', { token: response.access_token });
    setUser(profile);
  }

  /**
   * Creates a new user and automatically logs in afterwards.
   */
  async function register(fullName: string, email: string, password: string) {
    await apiRequest<User>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ full_name: fullName, email, password }),
    });
    await login(email, password);
  }

  /**
   * Clears local authentication information.
   */
  async function logout() {
    await AsyncStorage.removeItem('token');
    setToken(null);
    setUser(null);
  }

  /**
   * Reloads the current user profile from the API.
   */
  async function refreshUser() {
    if (!token) return;
    const profile = await apiRequest<User>('/auth/me', { token });
    setUser(profile);
  }

  const value = useMemo(() => ({ token, user, isLoading, login, register, logout, refreshUser }), [token, user, isLoading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Returns the authentication context or throws if used outside its provider.
 */
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
