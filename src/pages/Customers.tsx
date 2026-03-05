import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import {
    Users,
    Search,
    UserPlus,
    Mail,
    Phone,
    ShoppingCart,
    TrendingUp,
    Star,
} from 'lucide-react';

interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
    totalOrders: number;
    totalSpent: number;
    lastOrder: string;
    status: 'active' | 'inactive';
}

const mockCustomers: Customer[] = [
    { id: '1', name: 'Ali Yılmaz', email: 'ali@example.com', phone: '+90 555 111 2233', totalOrders: 24, totalSpent: 4580.50, lastOrder: '2024-03-06', status: 'active' },
    { id: '2', name: 'Ayşe Kara', email: 'ayse@example.com', phone: '+90 555 222 3344', totalOrders: 18, totalSpent: 3245.00, lastOrder: '2024-03-05', status: 'active' },
    { id: '3', name: 'Mehmet Demir', email: 'mehmet@example.com', phone: '+90 555 333 4455', totalOrders: 12, totalSpent: 2100.75, lastOrder: '2024-03-04', status: 'active' },
    { id: '4', name: 'Fatma Öz', email: 'fatma@example.com', phone: '+90 555 444 5566', totalOrders: 8, totalSpent: 1456.00, lastOrder: '2024-02-28', status: 'active' },
    { id: '5', name: 'Hasan Çelik', email: 'hasan@example.com', phone: '+90 555 555 6677', totalOrders: 5, totalSpent: 890.25, lastOrder: '2024-02-20', status: 'inactive' },
    { id: '6', name: 'Zeynep Ak', email: 'zeynep@example.com', phone: '+90 555 666 7788', totalOrders: 31, totalSpent: 6720.00, lastOrder: '2024-03-06', status: 'active' },
];

export function Customers() {
    const { t } = useTranslation();
    const [searchQuery, setSearchQuery] = useState('');

    const filteredCustomers = mockCustomers.filter((customer) =>
        customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const totalCustomers = mockCustomers.length;
    const activeCustomers = mockCustomers.filter((c) => c.status === 'active').length;
    const totalRevenue = mockCustomers.reduce((sum, c) => sum + c.totalSpent, 0);

    return (
        <div className="space-y-6 lg:space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-slide-in-up">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-foreground">{t('customers.title')}</h1>
                    <p className="text-muted-foreground mt-1 text-sm lg:text-base">{t('customers.subtitle')}</p>
                </div>
                <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium text-sm shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 transition-all duration-200 hover:-translate-y-0.5">
                    <UserPlus className="w-4 h-4" />
                    {t('customers.addCustomer')}
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-6">
                <div className="glass-card p-4 rounded-2xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                            <Users className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-xl font-bold text-foreground">{totalCustomers}</p>
                            <p className="text-xs text-muted-foreground">{t('customers.stats.total')}</p>
                        </div>
                    </div>
                </div>
                <div className="glass-card p-4 rounded-2xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                            <Star className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-xl font-bold text-foreground">{activeCustomers}</p>
                            <p className="text-xs text-muted-foreground">{t('customers.stats.active')}</p>
                        </div>
                    </div>
                </div>
                <div className="glass-card p-4 rounded-2xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                            <TrendingUp className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-xl font-bold text-foreground">${totalRevenue.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">{t('customers.stats.revenue')}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Search */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                    type="text"
                    placeholder={t('customers.searchPlaceholder')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                />
            </div>

            {/* Customer Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCustomers.map((customer, index) => (
                    <div
                        key={customer.id}
                        className="glass-card p-5 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                        style={{ animationDelay: `${index * 80}ms` }}
                    >
                        <div className="flex items-start gap-3 mb-4">
                            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center flex-shrink-0">
                                <span className="text-white font-semibold text-sm">
                                    {customer.name.split(' ').map((n) => n[0]).join('')}
                                </span>
                            </div>
                            <div className="min-w-0 flex-1">
                                <h3 className="font-semibold text-foreground truncate">{customer.name}</h3>
                                <span className={cn(
                                    "inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium mt-1",
                                    customer.status === 'active'
                                        ? "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400"
                                        : "bg-gray-100 dark:bg-gray-800 text-gray-500"
                                )}>
                                    {t(`customers.status.${customer.status}`)}
                                </span>
                            </div>
                        </div>

                        <div className="space-y-2 text-sm">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Mail className="w-3.5 h-3.5" />
                                <span className="truncate">{customer.email}</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Phone className="w-3.5 h-3.5" />
                                <span>{customer.phone}</span>
                            </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-sm">
                            <div className="flex items-center gap-1 text-muted-foreground">
                                <ShoppingCart className="w-3.5 h-3.5" />
                                <span>{customer.totalOrders} {t('customers.orders')}</span>
                            </div>
                            <span className="font-semibold text-foreground">${customer.totalSpent.toLocaleString()}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
