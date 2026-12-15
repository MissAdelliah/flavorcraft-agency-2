'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import type { User, Login, Register } from '@/types/auth';
import { loginUser } from '@/services/api/login';
import { registerUser } from '@/services/api/register';
import { logoutUser } from '@/services/api/logout';

// Describes what the box shares
interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  login: (credentials: Login) => Promise<boolean>;
  register: (userData: Register) => Promise<boolean>;
  setUser: (user: User | null) => void;
  logout: () => void;
}

// Creates the box
const AuthContext = createContext<AuthContextType | null>(null);

function isTokenExpired(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    if (!payload.exp) return false;
    return payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /* eslint-disable react-hooks/set-state-in-effect -- localStorage only exists in the browser, so the session must be restored after mount */
  useEffect(() => {
    const savedProfile = localStorage.getItem('profile');
    const savedToken = localStorage.getItem('accessToken');

    if (!savedProfile || !savedToken || isTokenExpired(savedToken)) {
      logoutUser();
      setIsLoading(false);
      return;
    }

    try {
      setUser(JSON.parse(savedProfile));
    } catch {
      logoutUser();
    }
    setIsLoading(false);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  async function login(credentials: Login): Promise<boolean> {
    setError(null);
    try {
      const profile = await loginUser(credentials);
      setUser(profile);
      return true;
    } catch (err) {
      setError((err as Error).message);
      return false;
    }
  }

  async function register(userData: Register): Promise<boolean> {
    setError(null);
    try {
      await registerUser(userData);
      return true;
    } catch (err) {
      setError((err as Error).message);
      return false;
    }
  }

  function logout() {
    logoutUser();
    setUser(null);
    setError(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, setUser, logout, isLoading, error, login, register }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
