import { useTranslation } from 'react-i18next';
import { useProducts } from '@/context/ProductContext';
import { cn } from '@/lib/utils';
import {

    TrendingUp,

    Package,
    DollarSign,
    ShoppingCart,
    Users,
    ArrowUpRight,
    ArrowDownRight,
} from 'lucide-react';

export function Reports() {
    const { t } = useTranslation();
    const { products } = useProducts();

    const totalProducts = products.length;
    const activeProducts = products.filter((p) => p.status === 'active').length;
    const draftProducts = products.filter((p) => p.status === 'draft').length;
    const totalValue = products.reduce((sum, p) => sum + p.salePrice, 0);

    // Mock chart data
    const monthlyData = [
        { month: t('reports.months.jan'), revenue: 45000, orders: 120 },
        { month: t('reports.months.feb'), revenue: 52000, orders: 145 },
        { month: t('reports.months.mar'), revenue: 48000, orders: 132 },
        { month: t('reports.months.apr'), revenue: 61000, orders: 168 },
        { month: t('reports.months.may'), revenue: 55000, orders: 155 },
        { month: t('reports.months.jun'), revenue: 67000, orders: 189 },
    ];

    const categoryDistribution = [
        { name: 'Textile', value: 35, color: '#8b5cf6' },
        { name: 'Food', value: 28, color: '#f59e0b' },
        { name: 'Electronics', value: 22, color: '#3b82f6' },
        { name: 'Other', value: 15, color: '#10b981' },
    ];

    const maxRevenue = Math.max(...monthlyData.map((d) => d.revenue));

    return (
        <div className="space-y-6 lg:space-y-8">
            {/* Header */}
            <div className="animate-slide-in-up">
                <h1 className="text-2xl lg:text-3xl font-bold text-foreground">{t('reports.title')}</h1>
                <p className="text-muted-foreground mt-1 text-sm lg:text-base">{t('reports.subtitle')}</p>
            </div>

            {/* Top Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
                {[
                    { label: t('reports.stats.revenue'), value: '$328,000', change: '+12.5%', up: true, icon: DollarSign, gradient: 'from-green-500 to-green-600' },
                    { label: t('reports.stats.orders'), value: '909', change: '+8.2%', up: true, icon: ShoppingCart, gradient: 'from-blue-500 to-blue-600' },
                    { label: t('reports.stats.products'), value: String(totalProducts), change: `+${activeProducts}`, up: true, icon: Package, gradient: 'from-purple-500 to-purple-600' },
                    { label: t('reports.stats.customers'), value: '156', change: '-2.4%', up: false, icon: Users, gradient: 'from-amber-500 to-amber-600' },
                ].map((stat, index) => (
                    <div key={stat.label} className="glass-card p-4 rounded-2xl" style={{ animationDelay: `${index * 80}ms` }}>
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn("w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center", stat.gradient)}>
                                <stat.icon className="w-5 h-5 text-white" />
                            </div>
                            <span className={cn(
                                "inline-flex items-center gap-0.5 text-xs font-semibold",
                                stat.up ? "text-green-600 dark:text-green-400" : "text-red-500"
                            )}>
                                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                {stat.change}
                            </span>
                        </div>
                        <p className="text-xl font-bold text-foreground">{stat.value}</p>
                        <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Chart */}
                <div className="lg:col-span-2 glass-card p-6 rounded-2xl">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="font-semibold text-foreground">{t('reports.charts.revenueOverview')}</h3>
                            <p className="text-sm text-muted-foreground">{t('reports.charts.last6Months')}</p>
                        </div>
                        <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
                            <TrendingUp className="w-4 h-4" />
                            <span className="text-sm font-semibold">+18.3%</span>
                        </div>
                    </div>

                    {/* Simple bar chart */}
                    <div className="flex items-end gap-3 h-48">
                        {monthlyData.map((data, index) => (
                            <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                                <span className="text-xs font-medium text-foreground">${(data.revenue / 1000).toFixed(0)}k</span>
                                <div
                                    className="w-full rounded-t-lg bg-gradient-to-t from-primary-500 to-primary-400 transition-all duration-500 hover:from-primary-600 hover:to-primary-500"
                                    style={{
                                        height: `${(data.revenue / maxRevenue) * 100}%`,
                                        animationDelay: `${index * 100}ms`,
                                    }}
                                />
                                <span className="text-xs text-muted-foreground">{data.month}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Category Distribution */}
                <div className="glass-card p-6 rounded-2xl">
                    <h3 className="font-semibold text-foreground mb-6">{t('reports.charts.categoryBreakdown')}</h3>

                    <div className="space-y-4">
                        {categoryDistribution.map((category) => (
                            <div key={category.name}>
                                <div className="flex items-center justify-between mb-1.5">
                                    <span className="text-sm font-medium text-foreground">{category.name}</span>
                                    <span className="text-sm text-muted-foreground">{category.value}%</span>
                                </div>
                                <div className="w-full h-2 rounded-full bg-muted">
                                    <div
                                        className="h-full rounded-full transition-all duration-700"
                                        style={{
                                            width: `${category.value}%`,
                                            backgroundColor: category.color,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Legend dots */}
                    <div className="mt-6 pt-4 border-t border-border flex flex-wrap gap-3">
                        {categoryDistribution.map((cat) => (
                            <div key={cat.name} className="flex items-center gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                                <span className="text-xs text-muted-foreground">{cat.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Product Stats */}
            <div className="glass-card p-6 rounded-2xl">
                <h3 className="font-semibold text-foreground mb-4">{t('reports.productSummary')}</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-4 rounded-xl bg-muted/30">
                        <p className="text-2xl font-bold text-foreground">{activeProducts}</p>
                        <p className="text-sm text-muted-foreground">{t('reports.activeProducts')}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-muted/30">
                        <p className="text-2xl font-bold text-foreground">{draftProducts}</p>
                        <p className="text-sm text-muted-foreground">{t('reports.draftProducts')}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-muted/30">
                        <p className="text-2xl font-bold text-foreground">${totalValue.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">{t('reports.totalValue')}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-muted/30">
                        <p className="text-2xl font-bold text-foreground">${(totalValue / (totalProducts || 1)).toFixed(2)}</p>
                        <p className="text-sm text-muted-foreground">{t('reports.avgPrice')}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
