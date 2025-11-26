import React, { createContext, useState, useEffect } from 'react';
import { getUser, setAuth, clearAuth, getToken } from '../utils/helpers';

type AuthCtx = {
  user: any | null;
  setUser: (u: any | null) => void;
  login: (token: string, refresh: string | null, user: any) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthCtx | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(getUser());

  useEffect(() => {
    // could verify token validity here
  }, []);

  const login = (token: string, refresh: string | null, user: any) => {
    setAuth(token, refresh, user);
    setUser(user);
  };

  const logout = () => {
    clearAuth();
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, setUser, login, logout }}>{children}</AuthContext.Provider>;
};
