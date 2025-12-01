import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { saveToStorage, getFromStorage } from '../services/firebaseService';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, name: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for persistent session
    const storedUser = getFromStorage<User | null>('user', null);
    if (storedUser) {
      setUser(storedUser);
    }
    setLoading(false);
  }, []);

  const signIn = async (email: string, name: string) => {
    // Mock Sign In
    const mockUser: User = {
      id: Date.now().toString(),
      email,
      name,
    };
    setUser(mockUser);
    saveToStorage('user', mockUser);
    return Promise.resolve();
  };

  const signOut = async () => {
    setUser(null);
    saveToStorage('user', null);
    return Promise.resolve();
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};