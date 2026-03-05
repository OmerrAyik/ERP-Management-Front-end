import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { useProducts } from '@/context/ProductContext';
import { ProductModal } from '@/components/ProductModal';
import { DeleteConfirmModal } from '@/components/DeleteConfirmModal';
import { Package, MoreHorizontal, ArrowUpRight, Pencil, Trash2 } from 'lucide-react';
import type { Product } from '@/types';

interface StatusBadgeProps {
  status: 'active' | 'draft' | 'inactive';
}

function StatusBadge({ status }: StatusBadgeProps) {
  const { t } = useTranslation();
  
  const styles = {
    active: 'badge-active',
    draft: 'badge-draft',
    inactive: 'badge-inactive',
  };

  return (
    <span className={cn(
      "inline-flex items-center px-2 py-0.5 lg:px-2.5 lg:py-1 rounded-full text-[10px] lg:text-xs font-medium animate-bounce-in",
      styles[status]
    )}>
      {t(`products.status.${status}`)}
    </span>
  );
}

interface ProductRowProps {
  product: Product;
  index: number;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

function ProductRow({ product, index, onEdit, onDelete }: ProductRowProps) {
  const [showActions, setShowActions] = useState(false);

  return (
    <tr 
      className={cn(
        "table-row-hover group border-b border-border last:border-b-0",
        "animate-slide-in-right"
      )}
      style={{ 
        animationDelay: `${200 + index * 80}ms`,
        animationFillMode: 'both'
      }}
    >
      <td className="py-3 lg:py-4 px-3 lg:px-4">
        <div className="flex items-center gap-2 lg:gap-3">
          <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20 transition-colors duration-250">
            <Package className="w-4 h-4 lg:w-5 lg:h-5 text-muted-foreground group-hover:text-primary-500 transition-colors duration-250" />
          </div>
          <div className="min-w-0">
            <p className="font-medium text-foreground text-sm truncate">{product.name}</p>
            <p className="text-xs text-muted-foreground">{product.sku}</p>
          </div>
        </div>
      </td>
      <td className="py-3 lg:py-4 px-3 lg:px-4 hidden sm:table-cell">
        <span className="inline-flex items-center px-2 lg:px-2.5 py-1 rounded-md bg-muted text-muted-foreground text-xs font-medium">
          {product.type}
        </span>
      </td>
      <td className="py-3 lg:py-4 px-3 lg:px-4 hidden md:table-cell text-sm text-muted-foreground">{product.category}</td>
      <td className="py-3 lg:py-4 px-3 lg:px-4">
        <span className="font-semibold text-foreground text-sm">${product.salePrice.toFixed(2)}</span>
      </td>
      <td className="py-3 lg:py-4 px-3 lg:px-4">
        <StatusBadge status={product.status} />
      </td>
      <td className="py-3 lg:py-4 px-3 lg:px-4">
        <div className="relative">
          <button 
            onClick={() => setShowActions(!showActions)}
            className="p-2 rounded-lg hover:bg-muted transition-colors duration-200"
          >
            <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
          </button>
          
          {showActions && (
            <>
              <div 
                className="fixed inset-0 z-10"
                onClick={() => setShowActions(false)}
              />
              <div className="absolute right-0 top-full mt-1 w-32 lg:w-36 bg-popover rounded-xl shadow-xl border border-border z-20 dropdown-menu">
                <button
                  onClick={() => { onEdit(product); setShowActions(false); }}
                  className="w-full flex items-center gap-2 px-3 lg:px-4 py-2 text-sm text-foreground hover:bg-muted first:rounded-t-xl transition-colors"
                >
                  <Pencil className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => { onDelete(product); setShowActions(false); }}
                  className="w-full flex items-center gap-2 px-3 lg:px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 last:rounded-b-xl transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      </td>
    </tr>
  );
}

interface RecentProductsProps {
  onViewAll?: () => void;
}

export function RecentProducts({ onViewAll }: RecentProductsProps) {
  const { t } = useTranslation();
  const { products, deleteProduct } = useProducts();
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const recentProducts = [...products]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = (product: Product) => {
    setDeletingProduct(product);
  };

  const confirmDelete = () => {
    if (deletingProduct) {
      deleteProduct(deletingProduct.id);
      setDeletingProduct(null);
    }
  };

  return (
    <>
      <div 
        className={cn(
          "bg-card rounded-2xl border border-border shadow-soft overflow-hidden",
          "animate-scale-in"
        )}
        style={{ animationDelay: '400ms', animationFillMode: 'both' }}
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 lg:px-6 py-4 border-b border-border">
          <div>
            <h2 className="text-base lg:text-lg font-semibold text-foreground">{t('dashboard.recentProducts')}</h2>
            <p className="text-xs lg:text-sm text-muted-foreground mt-0.5">{t('dashboard.recentProductsDesc')}</p>
          </div>
          <button 
            onClick={onViewAll}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-200"
          >
            {t('dashboard.viewAll')}
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px]">
            <thead>
              <tr className="border-b border-border">
                <th className="py-2 lg:py-3 px-3 lg:px-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {t('products.table.productName')}
                </th>
                <th className="py-2 lg:py-3 px-3 lg:px-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider hidden sm:table-cell">
                  {t('products.table.type')}
                </th>
                <th className="py-2 lg:py-3 px-3 lg:px-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell">
                  {t('products.table.category')}
                </th>
                <th className="py-2 lg:py-3 px-3 lg:px-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {t('products.table.salePrice')}
                </th>
                <th className="py-2 lg:py-3 px-3 lg:px-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {t('products.table.status')}
                </th>
                <th className="py-2 lg:py-3 px-3 lg:px-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {t('products.table.actions')}
                </th>
              </tr>
            </thead>
            <tbody>
              {recentProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 lg:py-12 text-center text-muted-foreground">
                    {t('products.empty.description')}
                  </td>
                </tr>
              ) : (
                recentProducts.map((product, index) => (
                  <ProductRow 
                    key={product.id} 
                    product={product} 
                    index={index}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ProductModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingProduct(null); }}
        product={editingProduct}
      />

      <DeleteConfirmModal
        isOpen={!!deletingProduct}
        onClose={() => setDeletingProduct(null)}
        onConfirm={confirmDelete}
        title={t('products.deleteProduct')}
        description={t('products.deleteConfirm')}
        itemName={deletingProduct?.name || ''}
      />
    </>
  );
}
