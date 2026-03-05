import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { useProducts } from '@/context/ProductContext';
import { categories } from '@/data/mockData';
import { X, Package, DollarSign, Tag, Box, CheckCircle } from 'lucide-react';
import type { Product } from '@/types';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product | null;
}

export function ProductModal({ isOpen, onClose, product }: ProductModalProps) {
  const { t } = useTranslation();
  const { addProduct, updateProduct, productTypes } = useProducts();
  const isEditing = !!product;

  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    type: '',
    category: '',
    unit: 'Piece',
    salePrice: '',
    status: 'active' as 'active' | 'draft' | 'inactive',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        sku: product.sku,
        type: product.type,
        category: product.category,
        unit: product.unit,
        salePrice: product.salePrice.toString(),
        status: product.status,
      });
    } else {
      setFormData({
        name: '',
        sku: '',
        type: productTypes[0]?.name || '',
        category: categories[1] || '',
        unit: 'Piece',
        salePrice: '',
        status: 'active',
      });
    }
    setErrors({});
  }, [product, productTypes, isOpen]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = t('errors.required');
    if (!formData.salePrice.trim()) newErrors.salePrice = t('errors.required');
    if (isNaN(Number(formData.salePrice))) newErrors.salePrice = t('errors.invalidNumber');
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const productData = {
      name: formData.name,
      sku: formData.sku || `SKU-${Date.now().toString().slice(-3)}`,
      type: formData.type,
      category: formData.category,
      unit: formData.unit,
      salePrice: Number(formData.salePrice),
      status: formData.status,
    };

    if (isEditing && product) {
      updateProduct(product.id, productData);
    } else {
      addProduct(productData);
    }
    onClose();
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      
      <div className="relative bg-card rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between px-5 lg:px-6 py-4 border-b border-border sticky top-0 bg-card z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg lg:text-xl font-bold text-foreground">
                {isEditing ? t('products.editProduct') : t('products.newProduct')}
              </h2>
              <p className="text-xs lg:text-sm text-muted-foreground">
                {isEditing ? t('products.updateProduct') : t('products.createProduct')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 lg:p-6 space-y-4">
          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              {t('products.form.productName')} <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder={t('products.form.productNamePlaceholder')}
                className={cn(
                  "w-full pl-10 pr-4 py-2.5 rounded-xl border bg-background text-sm focus:outline-none focus:ring-2 transition-all",
                  errors.name 
                    ? "border-red-300 focus:ring-red-500/20 focus:border-red-500" 
                    : "border-border focus:ring-primary-500/20 focus:border-primary-500"
                )}
              />
            </div>
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>

          {/* SKU and Price */}
          <div className="grid grid-cols-2 gap-3 lg:gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                {t('products.table.sku')}
              </label>
              <div className="relative">
                <Box className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  value={formData.sku}
                  onChange={(e) => handleChange('sku', e.target.value)}
                  placeholder={t('products.form.skuPlaceholder')}
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                {t('products.table.salePrice')} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  value={formData.salePrice}
                  onChange={(e) => handleChange('salePrice', e.target.value)}
                  placeholder={t('products.form.pricePlaceholder')}
                  className={cn(
                    "w-full pl-10 pr-3 py-2.5 rounded-xl border bg-background text-sm focus:outline-none focus:ring-2 transition-all",
                    errors.salePrice 
                      ? "border-red-300 focus:ring-red-500/20 focus:border-red-500" 
                      : "border-border focus:ring-primary-500/20 focus:border-primary-500"
                  )}
                />
              </div>
              {errors.salePrice && <p className="text-xs text-red-500 mt-1">{errors.salePrice}</p>}
            </div>
          </div>

          {/* Type and Category */}
          <div className="grid grid-cols-2 gap-3 lg:gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                {t('products.table.type')}
              </label>
              <select
                value={formData.type}
                onChange={(e) => handleChange('type', e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
              >
                {productTypes.map((type) => (
                  <option key={type.id} value={type.name}>{type.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                {t('products.table.category')}
              </label>
              <select
                value={formData.category}
                onChange={(e) => handleChange('category', e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
              >
                {categories.filter(c => c !== 'All Categories').map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Unit and Status */}
          <div className="grid grid-cols-2 gap-3 lg:gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                {t('products.table.unit')}
              </label>
              <select
                value={formData.unit}
                onChange={(e) => handleChange('unit', e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
              >
                <option value="Piece">{t('products.units.piece')}</option>
                <option value="Box">{t('products.units.box')}</option>
                <option value="Bag">{t('products.units.bag')}</option>
                <option value="Bottle">{t('products.units.bottle')}</option>
                <option value="Kg">{t('products.units.kg')}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                {t('products.table.status')}
              </label>
              <select
                value={formData.status}
                onChange={(e) => handleChange('status', e.target.value as 'active' | 'draft' | 'inactive')}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
              >
                <option value="active">{t('products.status.active')}</option>
                <option value="draft">{t('products.status.draft')}</option>
                <option value="inactive">{t('products.status.inactive')}</option>
              </select>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="px-4 lg:px-5 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-muted transition-colors"
            >
              {t('common.cancel')}
            </button>
            <button
              type="submit"
              className="btn-primary flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-xl text-sm font-medium text-white"
            >
              <CheckCircle className="w-4 h-4" />
              {isEditing ? t('common.update') : t('common.create')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
