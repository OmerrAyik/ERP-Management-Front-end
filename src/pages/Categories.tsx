import { useTranslation } from 'react-i18next';
import { Tags, Plus, FolderTree, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Categories() {
    const { t } = useTranslation();

    const mockCategories = [
        { id: '1', name: t('categories.items.clothing'), productCount: 145, color: '#8b5cf6' },
        { id: '2', name: t('categories.items.grocery'), productCount: 312, color: '#f59e0b' },
        { id: '3', name: t('categories.items.accessories'), productCount: 89, color: '#3b82f6' },
        { id: '4', name: t('categories.items.beverages'), productCount: 67, color: '#10b981' },
        { id: '5', name: t('categories.items.audio'), productCount: 34, color: '#ef4444' },
        { id: '6', name: t('categories.items.home'), productCount: 56, color: '#ec4899' },
    ];

    return (
        <div className="space-y-6 lg:space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-slide-in-up">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-foreground">{t('categories.title')}</h1>
                    <p className="text-muted-foreground mt-1 text-sm lg:text-base">{t('categories.subtitle')}</p>
                </div>
                <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium text-sm shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 transition-all duration-200 hover:-translate-y-0.5">
                    <Plus className="w-4 h-4" />
                    {t('categories.newCategory')}
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="glass-card p-4 rounded-2xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center">
                            <Tags className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-foreground">{mockCategories.length}</p>
                            <p className="text-xs text-muted-foreground">{t('categories.totalCategories')}</p>
                        </div>
                    </div>
                </div>
                <div className="glass-card p-4 rounded-2xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                            <FolderTree className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-foreground">{mockCategories.reduce((s, c) => s + c.productCount, 0)}</p>
                            <p className="text-xs text-muted-foreground">{t('categories.totalProducts')}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Category Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockCategories.map((category, index) => (
                    <div
                        key={category.id}
                        className={cn(
                            "glass-card p-5 rounded-2xl cursor-pointer group",
                            "hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                        )}
                        style={{ animationDelay: `${index * 80}ms` }}
                    >
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                                <div
                                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                                    style={{ backgroundColor: `${category.color}20` }}
                                >
                                    <Tags className="w-5 h-5" style={{ color: category.color }} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-foreground">{category.name}</h3>
                                    <p className="text-sm text-muted-foreground">
                                        {category.productCount} {t('categories.products')}
                                    </p>
                                </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>

                        {/* Progress bar */}
                        <div className="mt-4">
                            <div className="w-full h-1.5 rounded-full bg-muted">
                                <div
                                    className="h-full rounded-full transition-all duration-500"
                                    style={{
                                        width: `${Math.min((category.productCount / 350) * 100, 100)}%`,
                                        backgroundColor: category.color,
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
