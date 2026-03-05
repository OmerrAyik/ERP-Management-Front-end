export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: 'owner' | 'admin' | 'user';
  companyId: string;
  createdAt: string;
  lastLoginAt: string;
}

export interface Company {
  id: string;
  name: string;
  logo?: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  taxNumber?: string;
  industry?: string;
  employeeCount?: number;
  subscriptionPlan: 'free' | 'basic' | 'pro' | 'enterprise';
  subscriptionExpiry?: string;
  createdAt: string;
  ownerId: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  companyName: string;
}

export interface AuthState {
  user: User | null;
  company: Company | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
