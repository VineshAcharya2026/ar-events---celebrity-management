import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { clearSession, fetchSession } from '@/src/lib/jwtAuth';
import type { AdminSessionUser } from '@/src/types/auth';

interface AuthContextType {
  user: AdminSessionUser | null;
  loading: boolean;
  isAdmin: boolean;
  logout: () => void;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  isAdmin: false,
  logout: () => {},
  refreshSession: async () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AdminSessionUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  const refreshSession = useCallback(async () => {
    const session = await fetchSession();
    setUser(session);
    setIsAdmin(!!session);
    setLoading(false);
  }, []);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
    setIsAdmin(false);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin, logout, refreshSession }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
