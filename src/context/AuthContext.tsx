import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { toast } from 'sonner';
import type { User, Company, LoginCredentials, SignupData } from '@/types/auth';
import authService from '@/services/authService';
import { tokenStorage } from '@/services/api';

interface AuthContextType {
  user: User | null;
  company: Company | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
  updateCompany: (data: Partial<Company>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [company, setCompany] = useState<Company | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for saved session on mount
  useEffect(() => {
    const initAuth = async () => {
      const token = tokenStorage.getToken();
      const savedUser = localStorage.getItem('erp_user');
      const savedCompany = localStorage.getItem('erp_company');

      if (token || (savedUser && savedCompany)) {
        try {
          const data = await authService.getMe();
          setUser(data.user);
          setCompany(data.company);
        } catch {
          // If getMe fails, try local storage fallback
          if (savedUser && savedCompany) {
            setUser(JSON.parse(savedUser));
            setCompany(JSON.parse(savedCompany));
          } else {
            tokenStorage.clearAll();
          }
        }
      }

      setIsLoading(false);
    };

    initAuth();
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    setIsLoading(true);

    try {
      const response = await authService.login(credentials);

      setUser(response.user);
      setCompany(response.company);

      // Save to localStorage for session persistence
      localStorage.setItem('erp_user', JSON.stringify(response.user));
      localStorage.setItem('erp_company', JSON.stringify(response.company));

      toast.success('Welcome back!', {
        description: `Logged in as ${response.user.firstName} ${response.user.lastName}`,
      });
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signup = useCallback(async (data: SignupData) => {
    setIsLoading(true);

    try {
      const response = await authService.signup(data);

      setUser(response.user);
      setCompany(response.company);

      // Save to localStorage for session persistence
      localStorage.setItem('erp_user', JSON.stringify(response.user));
      localStorage.setItem('erp_company', JSON.stringify(response.company));

      toast.success('Account created successfully!', {
        description: `Welcome to ${response.company.name}`,
      });
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
    setCompany(null);
    toast.success('Logged out successfully');
  }, []);

  const updateUser = useCallback(async (data: Partial<User>) => {
    if (!user) return;

    try {
      const updatedUser = await authService.updateProfile(data);
      setUser(updatedUser);
      localStorage.setItem('erp_user', JSON.stringify(updatedUser));
    } catch {
      // Fallback: update locally
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('erp_user', JSON.stringify(updatedUser));
    }
  }, [user]);

  const updateCompany = useCallback((data: Partial<Company>) => {
    if (!company) return;

    const updatedCompany = { ...company, ...data };
    setCompany(updatedCompany);
    localStorage.setItem('erp_company', JSON.stringify(updatedCompany));
  }, [company]);

  return (
    <AuthContext.Provider
      value={{
        user,
        company,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        updateUser,
        updateCompany,
      }}
    >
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
