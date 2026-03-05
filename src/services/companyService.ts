import apiClient, { USE_MOCK, getErrorMessage } from './api';
import type { ApiResponse } from './api';
import type { Company } from '@/types/auth';

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ── Team Member type ────────────────────────────────────
export interface TeamMember {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: 'owner' | 'admin' | 'user';
    status: 'active' | 'pending';
    joinedAt: string;
    avatar?: string;
}

// ── Mock team data ──────────────────────────────────────
const MOCK_TEAM: TeamMember[] = [
    {
        id: '1',
        firstName: 'Ahmet',
        lastName: 'Yılmaz',
        email: 'demo@company.com',
        role: 'owner',
        status: 'active',
        joinedAt: '2024-01-01',
    },
    {
        id: '2',
        firstName: 'Elif',
        lastName: 'Kaya',
        email: 'elif@company.com',
        role: 'admin',
        status: 'active',
        joinedAt: '2024-02-15',
    },
    {
        id: '3',
        firstName: 'Mehmet',
        lastName: 'Demir',
        email: 'mehmet@company.com',
        role: 'user',
        status: 'active',
        joinedAt: '2024-03-01',
    },
];

// ── Company Service ─────────────────────────────────────
const companyService = {
    async getCompany(): Promise<Company> {
        if (USE_MOCK) {
            await delay(300);
            const saved = localStorage.getItem('erp_company');
            if (saved) return JSON.parse(saved);
            throw new Error('Company not found');
        }

        try {
            const { data } = await apiClient.get<ApiResponse<Company>>('/company');
            return data.data;
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },

    async updateCompany(companyData: Partial<Company>): Promise<Company> {
        if (USE_MOCK) {
            await delay(500);
            const saved = localStorage.getItem('erp_company');
            const current = saved ? JSON.parse(saved) : {};
            const updated = { ...current, ...companyData };
            localStorage.setItem('erp_company', JSON.stringify(updated));
            return updated;
        }

        try {
            const { data } = await apiClient.put<ApiResponse<Company>>('/company', companyData);
            return data.data;
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },

    async getTeamMembers(): Promise<TeamMember[]> {
        if (USE_MOCK) {
            await delay(300);
            return [...MOCK_TEAM];
        }

        try {
            const { data } = await apiClient.get<ApiResponse<TeamMember[]>>('/company/team');
            return data.data;
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },

    async inviteUser(email: string, role: 'admin' | 'user'): Promise<TeamMember> {
        if (USE_MOCK) {
            await delay(800);
            const newMember: TeamMember = {
                id: Date.now().toString(),
                firstName: '',
                lastName: '',
                email,
                role,
                status: 'pending',
                joinedAt: new Date().toISOString().split('T')[0],
            };
            return newMember;
        }

        try {
            const { data } = await apiClient.post<ApiResponse<TeamMember>>('/company/team/invite', {
                email,
                role,
            });
            return data.data;
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },

    async removeTeamMember(memberId: string): Promise<void> {
        if (USE_MOCK) {
            await delay(400);
            return;
        }

        try {
            await apiClient.delete(`/company/team/${memberId}`);
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },
};

export default companyService;
