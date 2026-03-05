import apiClient, { USE_MOCK, tokenStorage, getErrorMessage } from './api';
import type { ApiResponse } from './api';
import type { User, Company, LoginCredentials, SignupData } from '@/types/auth';

// ── Response types ──────────────────────────────────────
export interface AuthResponse {
    token: string;
    refreshToken?: string;
    user: User;
    company: Company;
}

// ── Mock Data ───────────────────────────────────────────
const MOCK_USER: User = {
    id: '1',
    email: 'demo@company.com',
    firstName: 'Ahmet',
    lastName: 'Yılmaz',
    role: 'owner',
    companyId: '1',
    createdAt: '2024-01-01',
    lastLoginAt: new Date().toISOString().split('T')[0],
};

const MOCK_COMPANY: Company = {
    id: '1',
    name: 'Acme Corporation',
    address: 'İstanbul, Türkiye',
    phone: '+90 212 555 0000',
    email: 'info@acme.com',
    website: 'www.acme.com',
    taxNumber: '1234567890',
    industry: 'Technology',
    employeeCount: 50,
    subscriptionPlan: 'pro',
    subscriptionExpiry: '2025-01-01',
    createdAt: '2024-01-01',
    ownerId: '1',
};

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ── Auth Service ────────────────────────────────────────
const authService = {
    async login(credentials: LoginCredentials): Promise<AuthResponse> {
        if (USE_MOCK) {
            await delay(800);
            if (credentials.email !== 'demo@company.com' || credentials.password !== 'password') {
                throw new Error('Invalid email or password');
            }
            const response: AuthResponse = {
                token: 'mock-jwt-token-' + Date.now(),
                refreshToken: 'mock-refresh-token-' + Date.now(),
                user: { ...MOCK_USER, lastLoginAt: new Date().toISOString().split('T')[0] },
                company: MOCK_COMPANY,
            };
            tokenStorage.setToken(response.token);
            if (response.refreshToken) tokenStorage.setRefreshToken(response.refreshToken);
            return response;
        }

        try {
            const { data } = await apiClient.post<ApiResponse<AuthResponse>>('/auth/login', credentials);
            tokenStorage.setToken(data.data.token);
            if (data.data.refreshToken) tokenStorage.setRefreshToken(data.data.refreshToken);
            return data.data;
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },

    async signup(signupData: SignupData): Promise<AuthResponse> {
        if (USE_MOCK) {
            await delay(1200);
            if (signupData.email === 'demo@company.com') {
                throw new Error('Email already registered');
            }
            const newCompany: Company = {
                id: Date.now().toString(),
                name: signupData.companyName,
                subscriptionPlan: 'free',
                createdAt: new Date().toISOString().split('T')[0],
                ownerId: '',
            };
            const newUser: User = {
                id: (Date.now() + 1).toString(),
                email: signupData.email,
                firstName: signupData.firstName,
                lastName: signupData.lastName,
                role: 'owner',
                companyId: newCompany.id,
                createdAt: new Date().toISOString().split('T')[0],
                lastLoginAt: new Date().toISOString().split('T')[0],
            };
            newCompany.ownerId = newUser.id;
            const response: AuthResponse = {
                token: 'mock-jwt-token-' + Date.now(),
                refreshToken: 'mock-refresh-token-' + Date.now(),
                user: newUser,
                company: newCompany,
            };
            tokenStorage.setToken(response.token);
            if (response.refreshToken) tokenStorage.setRefreshToken(response.refreshToken);
            return response;
        }

        try {
            const { data } = await apiClient.post<ApiResponse<AuthResponse>>('/auth/signup', signupData);
            tokenStorage.setToken(data.data.token);
            if (data.data.refreshToken) tokenStorage.setRefreshToken(data.data.refreshToken);
            return data.data;
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },

    async getMe(): Promise<{ user: User; company: Company }> {
        if (USE_MOCK) {
            await delay(300);
            const savedUser = localStorage.getItem('erp_user');
            const savedCompany = localStorage.getItem('erp_company');
            if (savedUser && savedCompany) {
                return { user: JSON.parse(savedUser), company: JSON.parse(savedCompany) };
            }
            throw new Error('Not authenticated');
        }

        try {
            const { data } = await apiClient.get<ApiResponse<{ user: User; company: Company }>>('/auth/me');
            return data.data;
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },

    async logout(): Promise<void> {
        if (!USE_MOCK) {
            try {
                await apiClient.post('/auth/logout');
            } catch {
                // Ignore logout errors
            }
        }
        tokenStorage.clearAll();
    },

    async updateProfile(userData: Partial<User>): Promise<User> {
        if (USE_MOCK) {
            await delay(500);
            const savedUser = localStorage.getItem('erp_user');
            const current = savedUser ? JSON.parse(savedUser) : MOCK_USER;
            const updated = { ...current, ...userData };
            localStorage.setItem('erp_user', JSON.stringify(updated));
            return updated;
        }

        try {
            const { data } = await apiClient.put<ApiResponse<User>>('/auth/profile', userData);
            return data.data;
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },
};

export default authService;
