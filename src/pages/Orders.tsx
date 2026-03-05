import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import {
    ShoppingCart,
    Search,
    Clock,
    CheckCircle2,
    Truck,
    XCircle,
    Package,
    DollarSign,
} from 'lucide-react';

interface Order {
    id: string;
    orderNumber: string;
    customer: string;
    items: number;
    total: number;
    status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
    date: string;
}

const mockOrders: Order[] = [
    { id: '1', orderNumber: 'ORD-001', customer: 'Ali Yılmaz', items: 3, total: 245.50, status: 'pending', date: '2024-03-06' },
    { id: '2', orderNumber: 'ORD-002', customer: 'Ayşe Kara', items: 1, total: 89.99, status: 'confirmed', date: '2024-03-05' },
    { id: '3', orderNumber: 'ORD-003', customer: 'Mehmet Demir', items: 5, total: 567.00, status: 'shipped', date: '2024-03-04' },
    { id: '4', orderNumber: 'ORD-004', customer: 'Fatma Öz', items: 2, total: 134.50, status: 'delivered', date: '2024-03-03' },
    { id: '5', orderNumber: 'ORD-005', customer: 'Hasan Çelik', items: 4, total: 398.75, status: 'cancelled', date: '2024-03-02' },
    { id: '6', orderNumber: 'ORD-006', customer: 'Zeynep Ak', items: 1, total: 45.00, status: 'delivered', date: '2024-03-01' },
    { id: '7', orderNumber: 'ORD-007', customer: 'Emre Koç', items: 6, total: 890.00, status: 'shipped', date: '2024-02-28' },
    { id: '8', orderNumber: 'ORD-008', customer: 'Selin Aydın', items: 2, total: 156.00, status: 'pending', date: '2024-02-27' },
];

const statusConfig = {
    pending: { icon: Clock, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20' },
    confirmed: { icon: CheckCircle2, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    shipped: { icon: Truck, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-900/20' },
    delivered: { icon: CheckCircle2, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-50 dark:bg-green-900/20' },
    cancelled: { icon: XCircle, color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900/20' },
};

export function Orders() {
    const { t } = useTranslation();
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');

    const filteredOrders = mockOrders.filter((order) => {
        const matchesSearch = order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.customer.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const totalRevenue = mockOrders.filter((o) => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0);
    const pendingCount = mockOrders.filter((o) => o.status === 'pending').length;
    const shippedCount = mockOrders.filter((o) => o.status === 'shipped').length;

    return (
        <div className="space-y-6 lg:space-y-8">
            {/* Header */}
            <div className="animate-slide-in-up">
                <h1 className="text-2xl lg:text-3xl font-bold text-foreground">{t('orders.title')}</h1>
                <p className="text-muted-foreground mt-1 text-sm lg:text-base">{t('orders.subtitle')}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
                <div className="glass-card p-4 rounded-2xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                            <ShoppingCart className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-xl font-bold text-foreground">{mockOrders.length}</p>
                            <p className="text-xs text-muted-foreground">{t('orders.stats.totalOrders')}</p>
                        </div>
                    </div>
                </div>
                <div className="glass-card p-4 rounded-2xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                            <DollarSign className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-xl font-bold text-foreground">${totalRevenue.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">{t('orders.stats.totalRevenue')}</p>
                        </div>
                    </div>
                </div>
                <div className="glass-card p-4 rounded-2xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
                            <Clock className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-xl font-bold text-foreground">{pendingCount}</p>
                            <p className="text-xs text-muted-foreground">{t('orders.stats.pending')}</p>
                        </div>
                    </div>
                </div>
                <div className="glass-card p-4 rounded-2xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                            <Truck className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-xl font-bold text-foreground">{shippedCount}</p>
                            <p className="text-xs text-muted-foreground">{t('orders.stats.inTransit')}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder={t('orders.searchPlaceholder')}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                    />
                </div>
                <div className="flex gap-2 flex-wrap">
                    {['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((status) => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={cn(
                                "px-3 py-2 rounded-xl text-xs font-medium transition-colors",
                                statusFilter === status
                                    ? "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400"
                                    : "bg-muted/50 text-muted-foreground hover:bg-muted"
                            )}
                        >
                            {t(`orders.filter.${status}`)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Orders Table */}
            <div className="glass-card rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-border">
                                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{t('orders.table.orderNo')}</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{t('orders.table.customer')}</th>
                                <th className="text-center px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{t('orders.table.items')}</th>
                                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{t('orders.table.total')}</th>
                                <th className="text-center px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{t('orders.table.status')}</th>
                                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{t('orders.table.date')}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {filteredOrders.map((order) => {
                                const config = statusConfig[order.status];
                                const StatusIcon = config.icon;

                                return (
                                    <tr key={order.id} className="hover:bg-muted/30 transition-colors cursor-pointer">
                                        <td className="px-4 py-3">
                                            <span className="font-mono text-sm font-semibold text-primary-600 dark:text-primary-400">{order.orderNumber}</span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="text-sm font-medium text-foreground">{order.customer}</span>
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                                                <Package className="w-3.5 h-3.5" />
                                                {order.items}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <span className="text-sm font-semibold text-foreground">${order.total.toFixed(2)}</span>
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <span className={cn("inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium", config.bg, config.color)}>
                                                <StatusIcon className="w-3 h-3" />
                                                {t(`orders.status.${order.status}`)}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <span className="text-sm text-muted-foreground">{order.date}</span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
