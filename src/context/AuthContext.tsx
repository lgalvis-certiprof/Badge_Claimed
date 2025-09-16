import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session, getCurrentUser, createAdminUser } from '@/lib/auth';
import { storage } from '@/lib/storage';
import { startInactivityTimer, stopInactivityTimer } from '@/lib/inactivity';
import { useI18n } from './I18nContext';
import { toast } from '@/hooks/use-toast';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  login: (user: User, remember: boolean) => void;
  logout: () => void;
  refreshSession: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { t } = useI18n();

  const handleSessionExpired = () => {
    logout();
    toast({
      title: t.session.expired,
      variant: "destructive"
    });
    window.location.href = '/login';
  };

  const refreshSession = () => {
    const currentSession = storage.getSession();
    const currentUser = getCurrentUser();
    
    setSession(currentSession);
    setUser(currentUser);
    
    if (currentSession && currentUser) {
      startInactivityTimer(handleSessionExpired);
    } else {
      stopInactivityTimer();
    }
  };

  const login = (user: User, remember: boolean) => {
    const { createSession } = require('@/lib/auth');
    const newSession = createSession(user, remember);
    setUser(user);
    setSession(newSession);
    startInactivityTimer(handleSessionExpired);
  };

  const logout = () => {
    storage.clearSession();
    setUser(null);
    setSession(null);
    stopInactivityTimer();
  };

  useEffect(() => {
    // Initialize app data
    storage.initializeApp();
    createAdminUser();
    
    // Check for existing session
    refreshSession();
    setIsLoading(false);
  }, []);

  return (
    <AuthContext.Provider value={{ 
      user, 
      session, 
      isLoading, 
      login, 
      logout, 
      refreshSession 
    }}>
      {children}
    </AuthContext.Provider>
  );
};