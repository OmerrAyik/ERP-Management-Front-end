import apiClient, { USE_MOCK, getErrorMessage } from './api';
import type { ApiResponse, PaginatedResponse } from './api';
import type { Product, ProductType } from '@/types';
import { allProducts as mockProducts, productTypes as mockTypes } from '@/data/mockData';

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ── Query params ────────────────────────────────────────
export interface ProductQueryParams {
    page?: number;
    pageSize?: number;
    search?: string;
    type?: string;
    category?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}

// ── Product Service ─────────────────────────────────────
const productService = {
    // ─ Products ─────────────────────────────────────────
    async getProducts(params?: ProductQueryParams): Promise<PaginatedResponse<Product>> {
        if (USE_MOCK) {
            await delay(300);
            let filtered = [...mockProducts];

            if (params?.search) {
                const q = params.search.toLowerCase();
                filtered = filtered.filter(
                    (p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q),
                );
            }
            if (params?.type && params.type !== 'All Types') {
                filtered = filtered.filter((p) => p.type === params.type);
            }
            if (params?.category && params.category !== 'All Categories') {
                filtered = filtered.filter((p) => p.category === params.category);
            }
            if (params?.status && params.status !== 'All Status') {
                filtered = filtered.filter((p) => p.status === params.status!.toLowerCase());
            }

            const page = params?.page || 1;
            const pageSize = params?.pageSize || 10;
            const start = (page - 1) * pageSize;

            return {
                data: filtered.slice(start, start + pageSize),
                total: filtered.length,
                page,
                pageSize,
                totalPages: Math.ceil(filtered.length / pageSize),
            };
        }

        try {
            const { data } = await apiClient.get<ApiResponse<PaginatedResponse<Product>>>('/products', {
                params,
            });
            return data.data;
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },

    async getProductById(id: string): Promise<Product> {
        if (USE_MOCK) {
            await delay(200);
            const product = mockProducts.find((p) => p.id === id);
            if (!product) throw new Error('Product not found');
            return product;
        }

        try {
            const { data } = await apiClient.get<ApiResponse<Product>>(`/products/${id}`);
            return data.data;
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },

    async createProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> {
        if (USE_MOCK) {
            await delay(500);
            const newProduct: Product = {
                ...product,
                id: Date.now().toString(),
                sku: product.sku || `SKU-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
                createdAt: new Date().toISOString().split('T')[0],
                updatedAt: new Date().toISOString().split('T')[0],
            };
            return newProduct;
        }

        try {
            const { data } = await apiClient.post<ApiResponse<Product>>('/products', product);
            return data.data;
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },

    async updateProduct(id: string, product: Partial<Product>): Promise<Product> {
        if (USE_MOCK) {
            await delay(500);
            const existing = mockProducts.find((p) => p.id === id);
            if (!existing) throw new Error('Product not found');
            return { ...existing, ...product, updatedAt: new Date().toISOString().split('T')[0] };
        }

        try {
            const { data } = await apiClient.put<ApiResponse<Product>>(`/products/${id}`, product);
            return data.data;
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },

    async deleteProduct(id: string): Promise<void> {
        if (USE_MOCK) {
            await delay(400);
            return;
        }

        try {
            await apiClient.delete(`/products/${id}`);
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },

    // ─ Product Types ────────────────────────────────────
    async getProductTypes(): Promise<ProductType[]> {
        if (USE_MOCK) {
            await delay(300);
            return [...mockTypes];
        }

        try {
            const { data } = await apiClient.get<ApiResponse<ProductType[]>>('/product-types');
            return data.data;
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },

    async createProductType(type: Omit<ProductType, 'id'>): Promise<ProductType> {
        if (USE_MOCK) {
            await delay(500);
            return { ...type, id: Date.now().toString() };
        }

        try {
            const { data } = await apiClient.post<ApiResponse<ProductType>>('/product-types', type);
            return data.data;
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },

    async updateProductType(id: string, type: Partial<ProductType>): Promise<ProductType> {
        if (USE_MOCK) {
            await delay(500);
            const existing = mockTypes.find((t) => t.id === id);
            if (!existing) throw new Error('Product type not found');
            return { ...existing, ...type };
        }

        try {
            const { data } = await apiClient.put<ApiResponse<ProductType>>(`/product-types/${id}`, type);
            return data.data;
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },

    async deleteProductType(id: string): Promise<void> {
        if (USE_MOCK) {
            await delay(400);
            return;
        }

        try {
            await apiClient.delete(`/product-types/${id}`);
        } catch (error) {
            throw new Error(getErrorMessage(error));
        }
    },
};

export default productService;
