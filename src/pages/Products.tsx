import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { useProducts } from '@/context/ProductContext';
import { ProductModal } from '@/components/ProductModal';
import { DeleteConfirmModal } from '@/components/DeleteConfirmModal';
import { categories, statuses } from '@/data/mockData';
import { 
  Search, 
  ChevronDown, 
  Plus,
  Package,
  ArrowUpDown,
  Pencil,
  Trash2,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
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
      "inline-flex items-center px-2 lg:px-2.5 py-1 rounded-full text-[10px] lg:text-xs font-medium",
      styles[status]
    )}>
      {t(`products.status.${status}`)}
    </span>
  );
}

interface FilterDropdownProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

function FilterDropdown({ label, options, value, onChange }: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 lg:px-4 py-2 lg:py-2.5 rounded-xl bg-card border border-border text-sm text-foreground hover:border-muted-foreground/30 hover:bg-muted transition-all min-w-[120px] lg:min-w-[140px]"
      >
        <span className="truncate">{value || label}</span>
        <ChevronDown className={cn("w-4 h-4 text-muted-foreground ml-auto transition-transform", isOpen && "rotate-180")} />
      </button>
      
      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 mt-1 w-40 lg:w-48 bg-popover rounded-xl shadow-xl border border-border z-20 dropdown-menu overflow-hidden">
            {options.map((option) => (
              <button
                key={option}
                onClick={() => { onChange(option); setIsOpen(false); }}
                className={cn(
                  "w-full px-3 lg:px-4 py-2 text-left text-sm transition-colors hover:bg-muted",
                  value === option ? "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 font-medium" : "text-foreground"
                )}
              >
                {option}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function Products() {
  const { t } = useTranslation();
  const { products, productTypes, deleteProduct } = useProducts();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState(t('common.allTypes'));
  const [selectedCategory, setSelectedCategory] = useState(t('common.allCategories'));
  const [selectedStatus, setSelectedStatus] = useState(t('common.allStatus'));
  const [selectedSort, setSelectedSort] = useState(t('common.sort'));
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);

  const typeNames = useMemo(() => 
    [t('common.allTypes'), ...productTypes.map(t => t.name)], 
    [productTypes, t]
  );

  const sortOptions = useMemo(() => [
    t('common.sort'),
    t('products.sortOptions.nameAsc'),
    t('products.sortOptions.nameDesc'),
    t('products.sortOptions.priceAsc'),
    t('products.sortOptions.priceDesc'),
    t('products.sortOptions.newest'),
  ], [t]);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType === t('common.allTypes') || product.type === selectedType;
      const matchesCategory = selectedCategory === t('common.allCategories') || product.category === selectedCategory;
      const matchesStatus = selectedStatus === t('common.allStatus') || product.status.toLowerCase() === selectedStatus.toLowerCase();
      
      return matchesSearch && matchesType && matchesCategory && matchesStatus;
    });

    switch (selectedSort) {
      case t('products.sortOptions.nameAsc'):
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case t('products.sortOptions.nameDesc'):
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case t('products.sortOptions.priceAsc'):
        result.sort((a, b) => a.salePrice - b.salePrice);
        break;
      case t('products.sortOptions.priceDesc'):
        result.sort((a, b) => b.salePrice - a.salePrice);
        break;
      case t('products.sortOptions.newest'):
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }

    return result;
  }, [products, searchQuery, selectedType, selectedCategory, selectedStatus, selectedSort, t]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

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

  const handleAddNew = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 lg:gap-4 animate-slide-in-up">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">{t('products.title')}</h1>
          <p className="text-muted-foreground mt-1 text-sm lg:text-base">{t('products.subtitle')}</p>
        </div>
        <button 
          onClick={handleAddNew}
          className="btn-primary flex items-center justify-center gap-2 px-4 lg:px-5 py-2.5 rounded-xl text-sm font-medium text-white shadow-lg shadow-primary-500/25 animate-bounce-in"
        >
          <Plus className="w-4 h-4" />
          {t('products.newProduct')}
        </button>
      </div>

      {/* Filter Bar */}
      <div 
        className="glass-card rounded-2xl p-3 lg:p-4 animate-slide-in-up"
        style={{ animationDelay: '100ms', animationFillMode: 'both' }}
      >
        <div className="flex flex-col lg:flex-row gap-3 lg:gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={t('common.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              className="w-full pl-10 pr-4 py-2 lg:py-2.5 rounded-xl bg-card border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:gap-3">
            <FilterDropdown
              label={t('common.allTypes')}
              options={typeNames}
              value={selectedType}
              onChange={(val) => { setSelectedType(val); setCurrentPage(1); }}
            />
            <FilterDropdown
              label={t('common.allCategories')}
              options={categories}
              value={selectedCategory}
              onChange={(val) => { setSelectedCategory(val); setCurrentPage(1); }}
            />
            <FilterDropdown
              label={t('common.allStatus')}
              options={statuses}
              value={selectedStatus}
              onChange={(val) => { setSelectedStatus(val); setCurrentPage(1); }}
            />
            <FilterDropdown
              label={t('common.sort')}
              options={sortOptions}
              value={selectedSort}
              onChange={setSelectedSort}
            />
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div 
        className={cn(
          "bg-card rounded-2xl border border-border shadow-soft overflow-hidden",
          "animate-scale-in"
        )}
        style={{ animationDelay: '200ms', animationFillMode: 'both' }}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="py-3 lg:py-4 px-3 lg:px-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  <button className="flex items-center gap-1 hover:text-foreground transition-colors">
                    {t('products.table.sku')}
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-3 lg:py-4 px-3 lg:px-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {t('products.table.productName')}
                </th>
                <th className="py-3 lg:py-4 px-3 lg:px-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider hidden sm:table-cell">
                  {t('products.table.type')}
                </th>
                <th className="py-3 lg:py-4 px-3 lg:px-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell">
                  {t('products.table.category')}
                </th>
                <th className="py-3 lg:py-4 px-3 lg:px-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider hidden lg:table-cell">
                  {t('products.table.unit')}
                </th>
                <th className="py-3 lg:py-4 px-3 lg:px-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {t('products.table.salePrice')}
                </th>
                <th className="py-3 lg:py-4 px-3 lg:px-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {t('products.table.status')}
                </th>
                <th className="py-3 lg:py-4 px-3 lg:px-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {t('products.table.actions')}
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedProducts.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 lg:py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-muted flex items-center justify-center">
                        <Package className="w-7 h-7 lg:w-8 lg:h-8 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-foreground font-medium">{t('products.empty.title')}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {searchQuery ? t('common.tryAgain') : t('products.empty.description')}
                        </p>
                      </div>
                      {!searchQuery && (
                        <button
                          onClick={handleAddNew}
                          className="mt-2 btn-primary flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white"
                        >
                          <Plus className="w-4 h-4" />
                          {t('products.empty.button')}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedProducts.map((product, index) => (
                  <tr 
                    key={product.id}
                    className={cn(
                      "table-row-hover group border-b border-border last:border-b-0",
                      "animate-slide-in-right"
                    )}
                    style={{ animationDelay: `${300 + index * 60}ms`, animationFillMode: 'both' }}
                  >
                    <td className="py-3 lg:py-4 px-3 lg:px-4">
                      <span className="text-sm font-medium text-muted-foreground">{product.sku}</span>
                    </td>
                    <td className="py-3 lg:py-4 px-3 lg:px-4">
                      <div className="flex items-center gap-2 lg:gap-3">
                        <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20 transition-colors">
                          <Package className="w-4 h-4 text-muted-foreground group-hover:text-primary-500 transition-colors" />
                        </div>
                        <span className="font-medium text-foreground text-sm truncate max-w-[120px] lg:max-w-none">{product.name}</span>
                      </div>
                    </td>
                    <td className="py-3 lg:py-4 px-3 lg:px-4 hidden sm:table-cell">
                      <span className="inline-flex items-center px-2 lg:px-2.5 py-1 rounded-md bg-muted text-muted-foreground text-xs font-medium">
                        {product.type}
                      </span>
                    </td>
                    <td className="py-3 lg:py-4 px-3 lg:px-4 hidden md:table-cell text-sm text-muted-foreground">{product.category}</td>
                    <td className="py-3 lg:py-4 px-3 lg:px-4 hidden lg:table-cell text-sm text-muted-foreground">{product.unit}</td>
                    <td className="py-3 lg:py-4 px-3 lg:px-4">
                      <span className="font-semibold text-foreground">${product.salePrice.toFixed(2)}</span>
                    </td>
                    <td className="py-3 lg:py-4 px-3 lg:px-4">
                      <StatusBadge status={product.status} />
                    </td>
                    <td className="py-3 lg:py-4 px-3 lg:px-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleEdit(product)}
                          className="p-2 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 text-muted-foreground hover:text-primary-600 transition-colors"
                          title={t('common.edit')}
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(product)}
                          className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-muted-foreground hover:text-red-600 transition-colors"
                          title={t('common.delete')}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filteredProducts.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 lg:px-6 py-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              {t('common.showing')} <span className="font-medium text-foreground">{Math.min((currentPage - 1) * itemsPerPage + 1, filteredProducts.length)}</span> -{' '}
              <span className="font-medium text-foreground">{Math.min(currentPage * itemsPerPage, filteredProducts.length)}</span> {t('common.of')}{' '}
              <span className="font-medium text-foreground">{filteredProducts.length}</span> {t('common.items')}
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">{t('common.previous')}</span>
              </button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={cn(
                      "w-8 h-8 rounded-lg text-sm font-medium transition-colors",
                      currentPage === page
                        ? "bg-primary-600 text-white"
                        : "text-muted-foreground hover:bg-muted"
                    )}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="hidden sm:inline">{t('common.next')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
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
    </div>
  );
}
