'use client';

import React, { createContext, useContext, useState } from 'react';
import { AdminUser } from '@/types';
import { adminUser as mockAdminUser } from '@/data/mockData';

interface AuthContextType {
  isAuthenticated: boolean;
  adminUser: AdminUser | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function initializeAuth() {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('antijerat_auth');
    return {
      isAuthenticated: !!stored,
      adminUser: stored ? mockAdminUser : null,
    };
  }
  return { isAuthenticated: false, adminUser: null };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const initialState = initializeAuth();
  const [isAuthenticated, setIsAuthenticated] = useState(initialState.isAuthenticated);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(initialState.adminUser);

  const login = (email: string, password: string): boolean => {
    if (email === 'admin@antijerat.id' && password === 'admin123') {
      setIsAuthenticated(true);
      setAdminUser(mockAdminUser);
      localStorage.setItem('antijerat_auth', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setAdminUser(null);
    localStorage.removeItem('antijerat_auth');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, adminUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
