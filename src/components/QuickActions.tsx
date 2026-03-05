import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { PlusCircle, List, Settings, ArrowRight } from 'lucide-react';

interface ActionCardProps {
  title: string;
  description: string;
  icon: React.ElementType;
  gradient: string;
  delay?: number;
  onClick?: () => void;
}

function ActionCard({ title, description, icon: Icon, gradient, delay = 0, onClick }: ActionCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "action-card group relative w-full text-left bg-card rounded-2xl p-4 lg:p-6 border border-border",
        "shadow-soft hover:shadow-soft-lg overflow-hidden",
        "animate-slide-in-up"
      )}
      style={{ 
        animationDelay: `${delay}ms`,
        animationFillMode: 'both'
      }}
    >
      <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br", gradient)} />
      
      <div className="relative">
        <div className="flex items-start justify-between">
          <div className={cn("action-icon w-10 h-10 lg:w-12 lg:h-12 rounded-xl flex items-center justify-center shadow-lg bg-gradient-to-br", gradient)}>
            <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
          </div>
          
          <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-full bg-muted flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
            <ArrowRight className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-muted-foreground group-hover:text-white transition-colors duration-300 transform group-hover:translate-x-0.5" />
          </div>
        </div>

        <div className="mt-3 lg:mt-4">
          <h3 className="text-base lg:text-lg font-semibold text-foreground group-hover:text-white transition-colors duration-300">
            {title}
          </h3>
          <p className="text-xs lg:text-sm text-muted-foreground group-hover:text-white/80 transition-colors duration-300 mt-1">
            {description}
          </p>
        </div>
      </div>
    </button>
  );
}

interface QuickActionsProps {
  onCreateProduct?: () => void;
  onViewProducts?: () => void;
  onManageTypes?: () => void;
}

export function QuickActions({ onCreateProduct, onViewProducts, onManageTypes }: QuickActionsProps) {
  const { t } = useTranslation();

  const actions = [
    {
      title: t('dashboard.actions.createProduct'),
      description: t('dashboard.actions.createProductDesc'),
      icon: PlusCircle,
      gradient: 'from-blue-500 to-blue-600',
      onClick: onCreateProduct,
    },
    {
      title: t('dashboard.actions.viewProducts'),
      description: t('dashboard.actions.viewProductsDesc'),
      icon: List,
      gradient: 'from-green-500 to-green-600',
      onClick: onViewProducts,
    },
    {
      title: t('dashboard.actions.manageTypes'),
      description: t('dashboard.actions.manageTypesDesc'),
      icon: Settings,
      gradient: 'from-purple-500 to-purple-600',
      onClick: onManageTypes,
    },
  ];

  return (
    <div className="space-y-3 lg:space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
        <h2 className="text-xs lg:text-sm font-medium text-muted-foreground uppercase tracking-wider">
          {t('dashboard.quickActions')}
        </h2>
        <div className="h-px flex-1 bg-gradient-to-l from-border to-transparent" />
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4">
        {actions.map((action, index) => (
          <ActionCard
            key={action.title}
            {...action}
            delay={100 + index * 100}
          />
        ))}
      </div>
    </div>
  );
}
