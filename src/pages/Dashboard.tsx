import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { KPICard } from '@/components/KPICard';
import { QuickActions } from '@/components/QuickActions';
import { RecentProducts } from '@/components/RecentProducts';
import { ProductModal } from '@/components/ProductModal';
import { useProducts } from '@/context/ProductContext';
import { Package, Layers, FileText, DollarSign } from 'lucide-react';
import type { ViewType } from '@/types';

interface DashboardProps {
  onViewChange: (view: ViewType) => void;
}

export function Dashboard({ onViewChange }: DashboardProps) {
  const { t } = useTranslation();
  const { products } = useProducts();
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // Calculate real-time KPI data
  const totalProducts = products.length;
  const draftProducts = products.filter((p) => p.status === 'draft').length;
  const totalValue = products.reduce((sum, p) => sum + p.salePrice, 0);

  const kpiCards = [
    {
      title: t('dashboard.kpi.totalProducts'),
      value: totalProducts,
      change: 12.5,
      changeLabel: t('dashboard.kpi.fromLastMonth'),
      icon: Package,
      iconBg: 'bg-gradient-to-br from-blue-500 to-blue-600',
      delay: 0,
    },
    {
      title: t('dashboard.kpi.productTypes'),
      value: 24,
      change: 3,
      changeLabel: t('dashboard.kpi.newThisMonth'),
      icon: Layers,
      iconBg: 'bg-gradient-to-br from-green-500 to-green-600',
      delay: 100,
    },
    {
      title: t('dashboard.kpi.draftProducts'),
      value: draftProducts,
      changeLabel: t('dashboard.kpi.pendingReview', { count: draftProducts }),
      icon: FileText,
      iconBg: 'bg-gradient-to-br from-amber-500 to-amber-600',
      delay: 200,
    },
    {
      title: t('dashboard.kpi.totalValue'),
      value: totalValue,
      prefix: '$',
      decimals: 0,
      change: 8.3,
      changeLabel: t('dashboard.kpi.fromLastMonth'),
      icon: DollarSign,
      iconBg: 'bg-gradient-to-br from-purple-500 to-purple-600',
      delay: 300,
    },
  ];

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Page Header */}
      <div className="animate-slide-in-up">
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground">{t('dashboard.title')}</h1>
        <p className="text-muted-foreground mt-1 text-sm lg:text-base">{t('dashboard.welcome')}</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
        {kpiCards.map((card) => (
          <KPICard key={card.title} {...card} />
        ))}
      </div>

      {/* Quick Actions */}
      <QuickActions 
        onCreateProduct={() => setIsProductModalOpen(true)}
        onViewProducts={() => onViewChange('products')}
        onManageTypes={() => onViewChange('product-types')}
      />

      {/* Recent Products */}
      <RecentProducts onViewAll={() => onViewChange('products')} />

      {/* Product Modal */}
      <ProductModal
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
      />
    </div>
  );
}
