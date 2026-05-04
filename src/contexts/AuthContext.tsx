import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Role = 'patient' | 'doctor' | 'admin' | 'guest';

interface AuthContextType {
  user: { role: Role; email: string } | null;
  loading: boolean;
  login: (email: string, role: Role, token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<{ role: Role; email: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check sessionStorage on mount
    const token = sessionStorage.getItem('smmg_token');
    const storedUser = sessionStorage.getItem('smmg_user');

    if (token && storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        sessionStorage.removeItem('smmg_token');
        sessionStorage.removeItem('smmg_user');
      }
    }
    
    // Simulate a small delay for verification to show the spinner/avoid flicker
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const login = (email: string, role: Role, token: string) => {
    const userData = { email, role };
    sessionStorage.setItem('smmg_token', token);
    sessionStorage.setItem('smmg_user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    sessionStorage.removeItem('smmg_token');
    sessionStorage.removeItem('smmg_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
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
