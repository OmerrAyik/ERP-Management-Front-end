import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { useProducts } from '@/context/ProductContext';
import { ProductTypeModal } from '@/components/ProductTypeModal';
import { DeleteConfirmModal } from '@/components/DeleteConfirmModal';
import { 
  Shirt, 
  Coffee, 
  Monitor, 
  Plus, 
  Hash,
  Type,
  Calendar,
  ToggleLeft,
  List,
  AlertCircle,
  Pencil,
  Trash2,
  Layers,
  Package
} from 'lucide-react';
import type { ProductType } from '@/types';

const iconMap: Record<string, React.ElementType> = {
  Shirt,
  Coffee,
  Monitor,
};

const typeIconMap: Record<string, React.ElementType> = {
  string: Type,
  number: Hash,
  date: Calendar,
  boolean: ToggleLeft,
  select: List,
};

const typeColorMap: Record<string, string> = {
  string: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800',
  number: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-800',
  date: 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800',
  boolean: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800',
  select: 'bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-900/30 dark:text-pink-400 dark:border-pink-800',
};

interface AttributeChipProps {
  name: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'select';
  required: boolean;
}

function AttributeChip({ name, type, required }: AttributeChipProps) {
  const TypeIcon = typeIconMap[type];
  
  return (
    <div className={cn(
      "attribute-chip inline-flex items-center gap-1.5 px-2 lg:px-2.5 py-1 rounded-lg text-[10px] lg:text-xs font-medium border",
      typeColorMap[type]
    )}>
      <TypeIcon className="w-3 h-3" />
      <span>{name}</span>
      {required && (
        <span className="flex items-center justify-center w-3.5 h-3.5 lg:w-4 lg:h-4 rounded-full bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400 ml-0.5">
          <span className="text-[8px] font-bold">!</span>
        </span>
      )}
    </div>
  );
}

interface TypeCardProps {
  type: ProductType;
  index: number;
  onEdit: (type: ProductType) => void;
  onDelete: (type: ProductType) => void;
}

function TypeCard({ type, index, onEdit, onDelete }: TypeCardProps) {
  const { t } = useTranslation();
  const Icon = iconMap[type.icon] || Package;
  
  return (
    <div
      className={cn(
        "type-card group relative bg-card rounded-2xl p-4 lg:p-6 border border-border",
        "shadow-soft hover:shadow-soft-lg overflow-hidden",
        "animate-slide-in-up"
      )}
      style={{ animationDelay: `${150 + index * 130}ms`, animationFillMode: 'both' }}
    >
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500"
        style={{ background: `linear-gradient(135deg, ${type.color}, transparent)` }}
      />
      
      <div className="relative">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3 lg:gap-4">
            <div 
              className="w-12 h-12 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110"
              style={{ background: `linear-gradient(135deg, ${type.color}, ${type.color}dd)` }}
            >
              <Icon className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
            </div>
            
            <div>
              <h3 className="text-lg lg:text-xl font-bold text-foreground group-hover:text-foreground transition-colors">
                {type.name}
              </h3>
              <p className="text-xs lg:text-sm text-muted-foreground mt-0.5">
                {type.attributeCount} {t('productTypes.attributeCount')}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(type)}
              className="p-2 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 text-muted-foreground hover:text-primary-600 transition-colors"
              title={t('common.edit')}
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(type)}
              className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-muted-foreground hover:text-red-600 transition-colors"
              title={t('common.delete')}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mt-3 lg:mt-4 line-clamp-2">
          {type.description}
        </p>

        <div className="mt-4 lg:mt-5">
          <div className="flex items-center gap-2 mb-2 lg:mb-3">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {t('productTypes.attributes')}
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>
          
          <div className="flex flex-wrap gap-1.5 lg:gap-2">
            {type.attributes.map((attr) => (
              <AttributeChip
                key={attr.id}
                name={attr.name}
                type={attr.type}
                required={attr.required}
              />
            ))}
          </div>
        </div>

        <div className="mt-4 lg:mt-5 pt-3 lg:pt-4 border-t border-border flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>
              {type.attributes.filter(a => a.required).length} {t('productTypes.requiredCount')}
            </span>
          </div>
          <button 
            onClick={() => onEdit(type)}
            className="text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
          >
            {t('common.configure')}
          </button>
        </div>
      </div>
    </div>
  );
}

export function ProductTypes() {
  const { t } = useTranslation();
  const { productTypes, deleteProductType } = useProducts();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingType, setEditingType] = useState<ProductType | null>(null);
  const [deletingType, setDeletingType] = useState<ProductType | null>(null);

  const handleAddNew = () => {
    setEditingType(null);
    setIsModalOpen(true);
  };

  const handleEdit = (type: ProductType) => {
    setEditingType(type);
    setIsModalOpen(true);
  };

  const handleDelete = (type: ProductType) => {
    setDeletingType(type);
  };

  const confirmDelete = () => {
    if (deletingType) {
      deleteProductType(deletingType.id);
      setDeletingType(null);
    }
  };

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 lg:gap-4 animate-slide-in-up">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">{t('productTypes.title')}</h1>
          <p className="text-muted-foreground mt-1 text-sm lg:text-base">{t('productTypes.subtitle')}</p>
        </div>
        <button 
          onClick={handleAddNew}
          className="btn-primary flex items-center justify-center gap-2 px-4 lg:px-5 py-2.5 rounded-xl text-sm font-medium text-white shadow-lg shadow-primary-500/25 animate-bounce-in"
        >
          <Plus className="w-4 h-4" />
          {t('productTypes.newType')}
        </button>
      </div>

      {/* Types Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
        {productTypes.map((type, index) => (
          <TypeCard 
            key={type.id} 
            type={type} 
            index={index}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
        
        <button
          onClick={handleAddNew}
          className={cn(
            "group relative flex flex-col items-center justify-center gap-3 lg:gap-4",
            "bg-muted/50 rounded-2xl p-4 lg:p-6 border-2 border-dashed border-border",
            "hover:border-primary-300 hover:bg-primary-50/30 dark:hover:bg-primary-900/10 transition-all duration-300",
            "min-h-[280px] lg:min-h-[320px] animate-slide-in-up"
          )}
          style={{ animationDelay: `${150 + productTypes.length * 130}ms`, animationFillMode: 'both' }}
        >
          <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-muted flex items-center justify-center group-hover:bg-primary-100 dark:group-hover:bg-primary-900/30 transition-colors duration-300">
            <Plus className="w-7 h-7 lg:w-8 lg:h-8 text-muted-foreground group-hover:text-primary-500 transition-colors duration-300" />
          </div>
          <div className="text-center">
            <h3 className="text-base lg:text-lg font-semibold text-foreground group-hover:text-primary-700 transition-colors">
              {t('productTypes.empty.title')}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {t('productTypes.empty.description')}
            </p>
          </div>
        </button>
      </div>

      {productTypes.length === 0 && (
        <div className="text-center py-12 lg:py-16">
          <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-muted flex items-center justify-center mx-auto">
            <Layers className="w-8 h-8 lg:w-10 lg:h-10 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mt-4">{t('productTypes.empty.title')}</h3>
          <p className="text-muted-foreground mt-1">{t('productTypes.empty.description')}</p>
          <button
            onClick={handleAddNew}
            className="mt-4 btn-primary flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white mx-auto"
          >
            <Plus className="w-4 h-4" />
            {t('productTypes.empty.button')}
          </button>
        </div>
      )}

      <ProductTypeModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingType(null); }}
        productType={editingType}
      />

      <DeleteConfirmModal
        isOpen={!!deletingType}
        onClose={() => setDeletingType(null)}
        onConfirm={confirmDelete}
        title={t('productTypes.deleteType')}
        description={t('productTypes.deleteConfirm')}
        itemName={deletingType?.name || ''}
      />
    </div>
  );
}
