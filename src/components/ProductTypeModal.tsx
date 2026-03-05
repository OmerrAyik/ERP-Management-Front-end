import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { useProducts } from '@/context/ProductContext';
import { 
  X, 
  Layers, 
  Plus, 
  Trash2, 
  Type,
  Hash,
  Calendar,
  ToggleLeft,
  List,
  CheckCircle
} from 'lucide-react';
import type { ProductType, Attribute } from '@/types';

interface ProductTypeModalProps {
  isOpen: boolean;
  onClose: () => void;
  productType?: ProductType | null;
}

const attributeTypeOptions = [
  { value: 'string', label: 'string', icon: Type },
  { value: 'number', label: 'number', icon: Hash },
  { value: 'date', label: 'date', icon: Calendar },
  { value: 'boolean', label: 'boolean', icon: ToggleLeft },
  { value: 'select', label: 'select', icon: List },
];

export function ProductTypeModal({ isOpen, onClose, productType }: ProductTypeModalProps) {
  const { t } = useTranslation();
  const { addProductType, updateProductType } = useProducts();
  const isEditing = !!productType;

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: 'Shirt',
    color: '#8b5cf6',
    attributes: [] as Attribute[],
  });

  const [newAttribute, setNewAttribute] = useState({
    name: '',
    type: 'string' as Attribute['type'],
    required: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (productType) {
      setFormData({
        name: productType.name,
        description: productType.description,
        icon: productType.icon,
        color: productType.color,
        attributes: [...productType.attributes],
      });
    } else {
      setFormData({
        name: '',
        description: '',
        icon: 'Shirt',
        color: '#8b5cf6',
        attributes: [],
      });
    }
    setNewAttribute({ name: '', type: 'string', required: false });
    setErrors({});
  }, [productType, isOpen]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = t('errors.required');
    if (!formData.description.trim()) newErrors.description = t('errors.required');
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const typeData = {
      name: formData.name,
      description: formData.description,
      icon: formData.icon,
      color: formData.color,
      attributeCount: formData.attributes.length,
      attributes: formData.attributes,
    };

    if (isEditing && productType) {
      updateProductType(productType.id, typeData);
    } else {
      addProductType(typeData);
    }
    onClose();
  };

  const addAttribute = () => {
    if (!newAttribute.name.trim()) return;
    
    const attr: Attribute = {
      id: Date.now().toString(),
      name: newAttribute.name,
      type: newAttribute.type,
      required: newAttribute.required,
    };

    setFormData((prev) => ({
      ...prev,
      attributes: [...prev.attributes, attr],
    }));
    setNewAttribute({ name: '', type: 'string', required: false });
  };

  const removeAttribute = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      attributes: prev.attributes.filter((a) => a.id !== id),
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      
      <div className="relative bg-card rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="flex items-center justify-between px-5 lg:px-6 py-4 border-b border-border sticky top-0 bg-card z-10">
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${formData.color}, ${formData.color}dd)` }}
            >
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg lg:text-xl font-bold text-foreground">
                {isEditing ? t('productTypes.editType') : t('productTypes.newType')}
              </h2>
              <p className="text-xs lg:text-sm text-muted-foreground">
                {isEditing ? t('productTypes.updateType') : t('productTypes.createType')}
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

        <form onSubmit={handleSubmit} className="p-5 lg:p-6 space-y-4 lg:space-y-5">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              {t('productTypes.form.typeName')} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              placeholder={t('productTypes.form.typeNamePlaceholder')}
              className={cn(
                "w-full px-3 lg:px-4 py-2.5 rounded-xl border bg-background text-sm focus:outline-none focus:ring-2 transition-all",
                errors.name 
                  ? "border-red-300 focus:ring-red-500/20 focus:border-red-500" 
                  : "border-border focus:ring-primary-500/20 focus:border-primary-500"
              )}
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              {t('productTypes.form.description')} <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              placeholder={t('productTypes.form.descriptionPlaceholder')}
              rows={3}
              className={cn(
                "w-full px-3 lg:px-4 py-2.5 rounded-xl border bg-background text-sm focus:outline-none focus:ring-2 transition-all resize-none",
                errors.description 
                  ? "border-red-300 focus:ring-red-500/20 focus:border-red-500" 
                  : "border-border focus:ring-primary-500/20 focus:border-primary-500"
              )}
            />
            {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              {t('productTypes.form.themeColor')}
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={formData.color}
                onChange={(e) => setFormData((prev) => ({ ...prev, color: e.target.value }))}
                className="w-12 h-10 rounded-xl border border-border cursor-pointer"
              />
              <input
                type="text"
                value={formData.color}
                onChange={(e) => setFormData((prev) => ({ ...prev, color: e.target.value }))}
                className="flex-1 px-3 lg:px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
              />
            </div>
          </div>

          <div className="border-t border-border pt-4 lg:pt-5">
            <label className="block text-sm font-medium text-foreground mb-3">
              {t('productTypes.attributes')} ({formData.attributes.length})
            </label>
            
            <div className="bg-muted/50 rounded-xl p-3 lg:p-4 space-y-3">
              <div className="flex gap-2 lg:gap-3">
                <input
                  type="text"
                  value={newAttribute.name}
                  onChange={(e) => setNewAttribute((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder={t('productTypes.form.attributeName')}
                  className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addAttribute())}
                />
                <select
                  value={newAttribute.type}
                  onChange={(e) => setNewAttribute((prev) => ({ ...prev, type: e.target.value as Attribute['type'] }))}
                  className="px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                >
                  {attributeTypeOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {t(`productTypes.attributeTypes.${opt.label}`)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newAttribute.required}
                    onChange={(e) => setNewAttribute((prev) => ({ ...prev, required: e.target.checked }))}
                    className="w-4 h-4 rounded border-border text-primary-600 focus:ring-primary-500"
                  />
                  {t('productTypes.form.requiredField')}
                </label>
                <button
                  type="button"
                  onClick={addAttribute}
                  disabled={!newAttribute.name.trim()}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  {t('productTypes.form.addAttribute')}
                </button>
              </div>
            </div>

            {formData.attributes.length > 0 && (
              <div className="mt-3 space-y-2">
                {formData.attributes.map((attr) => {
                  const typeOpt = attributeTypeOptions.find((o) => o.value === attr.type);
                  const TypeIcon = typeOpt?.icon || Type;
                  
                  return (
                    <div
                      key={attr.id}
                      className="flex items-center justify-between px-3 py-2 bg-card border border-border rounded-lg"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <TypeIcon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-foreground truncate">{attr.name}</span>
                        <span className="text-xs text-muted-foreground capitalize hidden sm:inline">({t(`productTypes.attributeTypes.${attr.type}`)})</span>
                        {attr.required && (
                          <span className="px-1.5 py-0.5 rounded bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-[10px] font-medium flex-shrink-0">
                            {t('common.required')}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAttribute(attr.id)}
                        className="p-1.5 rounded hover:bg-red-50 dark:hover:bg-red-900/20 text-muted-foreground hover:text-red-500 transition-colors flex-shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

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
