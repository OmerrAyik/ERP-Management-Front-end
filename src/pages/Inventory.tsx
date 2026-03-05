import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useProducts } from '@/context/ProductContext';
import { cn } from '@/lib/utils';
import {
    Warehouse,
    Search,
    Package,
    AlertTriangle,
    TrendingUp,
    ArrowUpDown,
} from 'lucide-react';

export function Inventory() {
    const { t } = useTranslation();
    const { products } = useProducts();
    const [searchQuery, setSearchQuery] = useState('');
    const [sortField, setSortField] = useState<'name' | 'stock' | 'value'>('name');

    // Generate mock stock data for existing products
    const inventoryItems = products.map((product) => ({
        ...product,
        stock: product.stock ?? Math.floor(Math.random() * 500) + 10,
        purchasePrice: product.purchasePrice ?? product.salePrice * 0.6,
        minStock: 20,
    }));

    const filteredItems = inventoryItems.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const sortedItems = [...filteredItems].sort((a, b) => {
        if (sortField === 'name') return a.name.localeCompare(b.name);
        if (sortField === 'stock') return (b.stock ?? 0) - (a.stock ?? 0);
        return (b.salePrice * (b.stock ?? 0)) - (a.salePrice * (a.stock ?? 0));
    });

    const totalStock = inventoryItems.reduce((sum, item) => sum + (item.stock ?? 0), 0);
    const totalValue = inventoryItems.reduce((sum, item) => sum + item.salePrice * (item.stock ?? 0), 0);
    const lowStockCount = inventoryItems.filter((item) => (item.stock ?? 0) < item.minStock).length;

    return (
        <div className="space-y-6 lg:space-y-8">
            {/* Header */}
            <div className="animate-slide-in-up">
                <h1 className="text-2xl lg:text-3xl font-bold text-foreground">{t('inventory.title')}</h1>
                <p className="text-muted-foreground mt-1 text-sm lg:text-base">{t('inventory.subtitle')}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
                <div className="glass-card p-4 rounded-2xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                            <Package className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-xl font-bold text-foreground">{inventoryItems.length}</p>
                            <p className="text-xs text-muted-foreground">{t('inventory.stats.totalItems')}</p>
                        </div>
                    </div>
                </div>
                <div className="glass-card p-4 rounded-2xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                            <Warehouse className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-xl font-bold text-foreground">{totalStock.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">{t('inventory.stats.totalStock')}</p>
                        </div>
                    </div>
                </div>
                <div className="glass-card p-4 rounded-2xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                            <TrendingUp className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-xl font-bold text-foreground">${totalValue.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">{t('inventory.stats.totalValue')}</p>
                        </div>
                    </div>
                </div>
                <div className="glass-card p-4 rounded-2xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
                            <AlertTriangle className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-xl font-bold text-foreground">{lowStockCount}</p>
                            <p className="text-xs text-muted-foreground">{t('inventory.stats.lowStock')}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Search & Sort */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder={t('inventory.searchPlaceholder')}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                    />
                </div>
                <div className="flex gap-2">
                    {(['name', 'stock', 'value'] as const).map((field) => (
                        <button
                            key={field}
                            onClick={() => setSortField(field)}
                            className={cn(
                                "px-3 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-1.5",
                                sortField === field
                                    ? "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400"
                                    : "bg-muted/50 text-muted-foreground hover:bg-muted"
                            )}
                        >
                            <ArrowUpDown className="w-3.5 h-3.5" />
                            {t(`inventory.sort.${field}`)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Table */}
            <div className="glass-card rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-border">
                                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{t('inventory.table.product')}</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{t('inventory.table.sku')}</th>
                                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{t('inventory.table.stock')}</th>
                                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{t('inventory.table.price')}</th>
                                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{t('inventory.table.value')}</th>
                                <th className="text-center px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{t('inventory.table.status')}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {sortedItems.map((item) => {
                                const isLowStock = (item.stock ?? 0) < item.minStock;
                                const value = item.salePrice * (item.stock ?? 0);

                                return (
                                    <tr key={item.id} className="hover:bg-muted/30 transition-colors">
                                        <td className="px-4 py-3">
                                            <span className="font-medium text-foreground text-sm">{item.name}</span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="text-sm text-muted-foreground font-mono">{item.sku}</span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <span className={cn("text-sm font-semibold", isLowStock ? "text-red-500" : "text-foreground")}>
                                                {(item.stock ?? 0).toLocaleString()}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <span className="text-sm text-foreground">${item.salePrice.toFixed(2)}</span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <span className="text-sm font-medium text-foreground">${value.toLocaleString()}</span>
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            {isLowStock ? (
                                                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400">
                                                    <AlertTriangle className="w-3 h-3" />
                                                    {t('inventory.lowStock')}
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center px-2 py-1 rounded-lg text-xs font-medium bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400">
                                                    {t('inventory.inStock')}
                                                </span>
                                            )}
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
