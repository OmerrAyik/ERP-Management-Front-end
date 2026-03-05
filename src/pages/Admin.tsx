import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useProducts } from '@/context/ProductContext';
import { cn } from '@/lib/utils';
import { 
  Users, 
  Building2, 
  Clock, 
  Activity,
  TrendingUp,
  TrendingDown,
  Package,
  Layers,
  DollarSign,
  BarChart3,
  PieChart,
  Calendar
} from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: React.ElementType;
  iconBg: string;
  delay?: number;
}

function StatCard({ title, value, change, icon: Icon, iconBg, delay = 0 }: StatCardProps) {
  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  return (
    <div
      className={cn(
        "bg-card rounded-2xl p-5 border border-border shadow-soft",
        "hover:shadow-soft-lg transition-all duration-300",
        "animate-slide-in-up"
      )}
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
    >
      <div className="flex items-start justify-between">
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", iconBg)}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        {change !== undefined && (
          <div className={cn(
            "flex items-center gap-1 text-xs font-medium",
            isPositive && "text-green-600 dark:text-green-400",
            isNegative && "text-red-600 dark:text-red-400",
            !isPositive && !isNegative && "text-gray-500"
          )}>
            {isPositive && <TrendingUp className="w-3 h-3" />}
            {isNegative && <TrendingDown className="w-3 h-3" />}
            <span>{Math.abs(change)}%</span>
          </div>
        )}
      </div>
      <div className="mt-3">
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <p className="text-sm text-muted-foreground mt-0.5">{title}</p>
      </div>
    </div>
  );
}

interface ActivityItemProps {
  user: string;
  action: string;
  entity: string;
  time: string;
  type: 'create' | 'update' | 'delete' | 'login';
}

function ActivityItem({ user, action, entity, time, type }: ActivityItemProps) {
  const typeColors = {
    create: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    update: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    delete: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    login: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
  };

  const typeLabels = {
    create: 'Create',
    update: 'Update',
    delete: 'Delete',
    login: 'Login',
  };

  return (
    <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-muted/50 transition-colors">
      <div className={cn("w-2 h-2 rounded-full", type === 'create' && "bg-green-500", type === 'update' && "bg-blue-500", type === 'delete' && "bg-red-500", type === 'login' && "bg-gray-400")} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          <span className="font-semibold">{user}</span> {action} <span className="text-primary">{entity}</span>
        </p>
        <p className="text-xs text-muted-foreground">{time}</p>
      </div>
      <span className={cn("px-2 py-1 rounded-full text-xs font-medium", typeColors[type])}>
        {typeLabels[type]}
      </span>
    </div>
  );
}

export function Admin() {
  const { t } = useTranslation();
  const { products } = useProducts();

  // Calculate stats
  const stats = useMemo(() => {
    const activeProducts = products.filter(p => p.status === 'active').length;
    const draftProducts = products.filter(p => p.status === 'draft').length;
    const totalValue = products.reduce((sum, p) => sum + p.salePrice, 0);
    
    // Category distribution
    const categoryCount: Record<string, number> = {};
    products.forEach(p => {
      categoryCount[p.category] = (categoryCount[p.category] || 0) + 1;
    });

    return {
      activeProducts,
      draftProducts,
      totalValue,
      categoryCount,
    };
  }, [products]);

  // Mock activity data
  const activities: ActivityItemProps[] = [
    { user: 'John Doe', action: 'created', entity: 'Premium Cotton T-Shirt', time: '2 minutes ago', type: 'create' },
    { user: 'Jane Smith', action: 'updated', entity: 'Organic Honey 500g', time: '15 minutes ago', type: 'update' },
    { user: 'Mike Johnson', action: 'deleted', entity: 'Old Product SKU-099', time: '1 hour ago', type: 'delete' },
    { user: 'Sarah Wilson', action: 'logged in', entity: '', time: '2 hours ago', type: 'login' },
    { user: 'John Doe', action: 'created', entity: 'New Product Type: Furniture', time: '3 hours ago', type: 'create' },
    { user: 'Admin', action: 'updated', entity: 'System Settings', time: '5 hours ago', type: 'update' },
  ];

  // Category chart data
  const categoryData = Object.entries(stats.categoryCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const maxCategoryCount = Math.max(...categoryData.map(d => d[1]), 1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-slide-in-up">
        <h1 className="text-3xl font-bold text-foreground">{t('admin.title')}</h1>
        <p className="text-muted-foreground mt-1">{t('admin.subtitle')}</p>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title={t('admin.cards.totalUsers')}
          value="1,247"
          change={12.5}
          icon={Users}
          iconBg="bg-gradient-to-br from-blue-500 to-blue-600"
          delay={0}
        />
        <StatCard
          title={t('admin.cards.activeUsers')}
          value="892"
          change={8.3}
          icon={Activity}
          iconBg="bg-gradient-to-br from-green-500 to-green-600"
          delay={100}
        />
        <StatCard
          title={t('admin.cards.totalCompanies')}
          value="24"
          change={2}
          icon={Building2}
          iconBg="bg-gradient-to-br from-purple-500 to-purple-600"
          delay={200}
        />
        <StatCard
          title={t('admin.cards.systemUptime')}
          value="99.9%"
          icon={Clock}
          iconBg="bg-gradient-to-br from-amber-500 to-amber-600"
          delay={300}
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          title={t('dashboard.kpi.totalProducts')}
          value={products.length}
          change={5.2}
          icon={Package}
          iconBg="bg-gradient-to-br from-indigo-500 to-indigo-600"
          delay={400}
        />
        <StatCard
          title={t('admin.cards.apiCalls')}
          value="45.2K"
          change={-2.1}
          icon={BarChart3}
          iconBg="bg-gradient-to-br from-cyan-500 to-cyan-600"
          delay={500}
        />
        <StatCard
          title={t('admin.cards.storageUsed')}
          value="68.4 GB"
          change={15.3}
          icon={PieChart}
          iconBg="bg-gradient-to-br from-rose-500 to-rose-600"
          delay={600}
        />
      </div>

      {/* Charts & Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Category Distribution */}
        <div 
          className="lg:col-span-2 bg-card rounded-2xl border border-border shadow-soft p-6 animate-slide-in-up"
          style={{ animationDelay: '700ms', animationFillMode: 'both' }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">{t('admin.charts.categoryDistribution')}</h3>
              <p className="text-sm text-muted-foreground">Products by category</p>
            </div>
            <div className="p-2 rounded-lg bg-muted">
              <PieChart className="w-5 h-5 text-muted-foreground" />
            </div>
          </div>

          {categoryData.length > 0 ? (
            <div className="space-y-4">
              {categoryData.map(([category, count]) => (
                <div key={category} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground">{category}</span>
                    <span className="text-muted-foreground">{count} products</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full transition-all duration-500"
                      style={{ width: `${(count / maxCategoryCount) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No data available
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div 
          className="bg-card rounded-2xl border border-border shadow-soft p-6 animate-slide-in-up"
          style={{ animationDelay: '800ms', animationFillMode: 'both' }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">{t('admin.recentActivity.title')}</h3>
              <p className="text-sm text-muted-foreground">Latest system events</p>
            </div>
            <div className="p-2 rounded-lg bg-muted">
              <Calendar className="w-5 h-5 text-muted-foreground" />
            </div>
          </div>

          <div className="space-y-1 max-h-[320px] overflow-y-auto pr-2">
            {activities.map((activity, index) => (
              <ActivityItem key={index} {...activity} />
            ))}
          </div>
        </div>
      </div>

      {/* Product Overview */}
      <div 
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-slide-in-up"
        style={{ animationDelay: '900ms', animationFillMode: 'both' }}
      >
        <div className="bg-card rounded-2xl border border-border shadow-soft p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <Package className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stats.activeProducts}</p>
              <p className="text-sm text-muted-foreground">{t('products.status.active')} Products</p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border shadow-soft p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <Layers className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stats.draftProducts}</p>
              <p className="text-sm text-muted-foreground">{t('products.status.draft')} Products</p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border shadow-soft p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">${stats.totalValue.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">{t('dashboard.kpi.totalValue')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
