import React, { createContext, useContext, useState, useCallback } from 'react';
import { toast } from 'sonner';
import type { Product, ProductType } from '@/types';
import { allProducts as initialProducts, productTypes as initialTypes } from '@/data/mockData';

interface ProductContextType {
  products: Product[];
  productTypes: ProductType[];
  isLoading: boolean;
  error: string | null;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addProductType: (type: Omit<ProductType, 'id'>) => void;
  updateProductType: (id: string, type: Partial<ProductType>) => void;
  deleteProductType: (id: string) => void;
  clearError: () => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [productTypes, setProductTypes] = useState<ProductType[]>(initialTypes);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const generateSKU = () => {
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `SKU-${random}`;
  };

  const addProduct = useCallback((productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    setIsLoading(true);
    setError(null);

    try {
      const newProduct: Product = {
        ...productData,
        id: Date.now().toString(),
        sku: productData.sku || generateSKU(),
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
      };
      setProducts((prev) => [newProduct, ...prev]);
      toast.success('Product created successfully!', {
        description: `${newProduct.name} has been added to your catalog.`,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create product';
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateProduct = useCallback((id: string, productData: Partial<Product>) => {
    setIsLoading(true);
    setError(null);

    try {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === id
            ? { ...p, ...productData, updatedAt: new Date().toISOString().split('T')[0] }
            : p
        )
      );
      toast.success('Product updated successfully!');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update product';
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const product = products.find((p) => p.id === id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      toast.success('Product deleted!', {
        description: `${product?.name} has been removed from your catalog.`,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete product';
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, [products]);

  const addProductType = useCallback((typeData: Omit<ProductType, 'id'>) => {
    setIsLoading(true);
    setError(null);

    try {
      const newType: ProductType = {
        ...typeData,
        id: Date.now().toString(),
      };
      setProductTypes((prev) => [...prev, newType]);
      toast.success('Product type created successfully!');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create product type';
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateProductType = useCallback((id: string, typeData: Partial<ProductType>) => {
    setIsLoading(true);
    setError(null);

    try {
      setProductTypes((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...typeData } : t))
      );
      toast.success('Product type updated successfully!');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update product type';
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteProductType = useCallback((id: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const type = productTypes.find((t) => t.id === id);
      setProductTypes((prev) => prev.filter((t) => t.id !== id));
      toast.success('Product type deleted!', {
        description: `${type?.name} has been removed.`,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete product type';
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, [productTypes]);

  return (
    <ProductContext.Provider
      value={{
        products,
        productTypes,
        isLoading,
        error,
        addProduct,
        updateProduct,
        deleteProduct,
        addProductType,
        updateProductType,
        deleteProductType,
        clearError,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
}
