import { useTranslation } from 'react-i18next';
import { X, AlertTriangle, Trash2 } from 'lucide-react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  itemName: string;
}

export function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  itemName,
}: DeleteConfirmModalProps) {
  const { t } = useTranslation();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      
      <div className="relative bg-card rounded-2xl shadow-2xl w-full max-w-md animate-scale-in overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 lg:px-6 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <h2 className="text-lg lg:text-xl font-bold text-foreground">{title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 lg:p-6">
          <p className="text-foreground">
            {description} <span className="font-semibold text-foreground">"{itemName}"</span>?
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            {t('products.deleteWarning')}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 px-5 lg:px-6 py-4 border-t border-border bg-muted/50">
          <button
            onClick={onClose}
            className="px-4 lg:px-5 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-background hover:shadow-sm transition-all"
          >
            {t('common.cancel')}
          </button>
          <button
            onClick={onConfirm}
            className="flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-red-600 hover:bg-red-700 shadow-lg shadow-red-600/25 transition-all"
          >
            <Trash2 className="w-4 h-4" />
            {t('common.delete')}
          </button>
        </div>
      </div>
    </div>
  );
}
