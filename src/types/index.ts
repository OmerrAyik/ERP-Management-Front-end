export interface Product {
  id: string;
  sku: string;
  name: string;
  description?: string;
  type: string;
  category: string;
  unit: string;
  salePrice: number;
  purchasePrice?: number;
  stock?: number;
  barcode?: string;
  status: 'active' | 'draft' | 'inactive';
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductType {
  id: string;
  name: string;
  icon: string;
  description: string;
  attributeCount: number;
  attributes: Attribute[];
  color: string;
}

export interface Attribute {
  id: string;
  name: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'select';
  required: boolean;
  options?: string[];
}

export interface KPIData {
  totalProducts: number;
  productTypes: number;
  draftProducts: number;
  totalValue: number;
  productChange: number;
  typeChange: number;
  draftPending: number;
  valueChange: number;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  active?: boolean;
}

export interface Company {
  id: string;
  name: string;
  logo?: string;
}

export type ViewType =
  | 'dashboard'
  | 'products'
  | 'product-types'
  | 'categories'
  | 'inventory'
  | 'orders'
  | 'customers'
  | 'reports'
  | 'admin';
