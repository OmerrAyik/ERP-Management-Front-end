import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import type { ViewType } from '@/types';
import {
  LayoutDashboard,
  Package,
  Layers,
  Tags,
  Warehouse,
  ShoppingCart,
  Users,
  BarChart3,
  Building2,
  LogOut,
  Sun,
  Moon,
  Globe,
  Shield,
  Menu,
  X,
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  LayoutDashboard,
  Package,
  Layers,
  Tags,
  Warehouse,
  ShoppingCart,
  Users,
  BarChart3,
  Shield,
};

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const { user, company, logout } = useAuth();
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: t('nav.dashboard'), icon: 'LayoutDashboard' },
    { id: 'products', label: t('nav.products'), icon: 'Package' },
    { id: 'product-types', label: t('nav.productTypes'), icon: 'Layers' },
    { id: 'categories', label: t('nav.categories'), icon: 'Tags' },
    { id: 'inventory', label: t('nav.inventory'), icon: 'Warehouse' },
    { id: 'orders', label: t('nav.orders'), icon: 'ShoppingCart' },
    { id: 'customers', label: t('nav.customers'), icon: 'Users' },
    { id: 'reports', label: t('nav.reports'), icon: 'BarChart3' },
    { id: 'admin', label: t('nav.admin'), icon: 'Shield' },
  ];

  const handleNavClick = (id: string) => {
    onViewChange(id as ViewType);
    setIsMobileMenuOpen(false);
  };

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    setIsLangOpen(false);
  };

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-background/95 backdrop-blur-xl border-b border-border z-50 px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
            <Package className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <h1 className="font-semibold text-foreground text-base truncate">{company?.name || t('app.name')}</h1>
            <p className="text-xs text-muted-foreground">{t('app.subtitle')}</p>
          </div>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-64 z-50 flex-col">
        <div className="absolute inset-0 bg-sidebar-background/95 backdrop-blur-xl border-r border-sidebar-border" />

        <div className="relative flex flex-col h-full">
          {/* Logo & Company */}
          <div className="p-4 border-b border-sidebar-border">
            <div className="flex items-center gap-3 animate-slide-in-left">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/25 flex-shrink-0">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <h1 className="font-semibold text-sidebar-foreground text-base truncate">{company?.name || t('app.name')}</h1>
                <p className="text-xs text-sidebar-foreground/60">{t('app.subtitle')}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-2 overflow-y-auto">
            <div className="space-y-0.5">
              {navItems.map((item, index) => {
                const Icon = iconMap[item.icon];
                const isActive = currentView === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={cn(
                      "nav-item w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200",
                      isActive
                        ? "active bg-gradient-to-r from-primary-50/80 to-transparent dark:from-primary-900/20 text-primary-700 dark:text-primary-400"
                        : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-muted/50"
                    )}
                    style={{ animationDelay: `${100 + index * 30}ms` }}
                  >
                    <Icon className={cn("w-5 h-5 flex-shrink-0 transition-colors", isActive ? "text-primary-600 dark:text-primary-400" : "text-sidebar-foreground/50")} />
                    <span className="font-medium text-sm truncate">{item.label}</span>
                    {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Bottom Section - Compact */}
          <div className="p-3 border-t border-sidebar-border">
            {/* Theme & Language - Inline */}
            <div className="flex items-center gap-2 mb-3">
              <button
                onClick={toggleTheme}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                title={theme === 'light' ? t('theme.dark') : t('theme.light')}
              >
                {theme === 'light' ? (
                  <Moon className="w-4 h-4 text-sidebar-foreground/70" />
                ) : (
                  <Sun className="w-4 h-4 text-amber-400" />
                )}
              </button>

              <div className="relative flex-1">
                <button
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <Globe className="w-4 h-4 text-sidebar-foreground/70" />
                  <span className="text-sm font-medium text-sidebar-foreground/70">{i18n.language.toUpperCase()}</span>
                </button>

                {isLangOpen && (
                  <div className="absolute bottom-full left-0 right-0 mb-2 bg-popover rounded-xl shadow-xl border border-border overflow-hidden z-50 dropdown-menu">
                    <button
                      onClick={() => changeLanguage('tr')}
                      className={cn("w-full px-4 py-2 text-left text-sm transition-colors hover:bg-muted", i18n.language === 'tr' && "bg-primary-50 dark:bg-primary-900/20 text-primary-700")}
                    >
                      Türkçe
                    </button>
                    <button
                      onClick={() => changeLanguage('en')}
                      className={cn("w-full px-4 py-2 text-left text-sm transition-colors hover:bg-muted", i18n.language === 'en' && "bg-primary-50 dark:bg-primary-900/20 text-primary-700")}
                    >
                      English
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer">
              <div className="relative flex-shrink-0">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                  <span className="text-white font-medium text-sm">
                    {user?.firstName?.[0]}{user?.lastName?.[0]}
                  </span>
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-500 border-2 border-background" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-xs text-sidebar-foreground/60 capitalize">{user?.role}</p>
              </div>
              <button
                onClick={logout}
                className="p-2 rounded-lg hover:bg-muted transition-colors flex-shrink-0"
                title="Logout"
              >
                <LogOut className="w-4 h-4 text-sidebar-foreground/50" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="absolute right-0 top-16 bottom-0 w-72 bg-background border-l border-border shadow-2xl overflow-y-auto animate-slide-in-right">
            <div className="p-4 space-y-4">
              {/* Company Info */}
              <div className="p-4 rounded-xl bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-5 h-5 text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-foreground truncate">{company?.name}</p>
                    <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
                  </div>
                </div>
              </div>

              {/* Nav Items */}
              <div className="space-y-1">
                {navItems.map((item) => {
                  const Icon = iconMap[item.icon];
                  const isActive = currentView === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors",
                        isActive
                          ? "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400"
                          : "text-foreground/70 hover:bg-muted"
                      )}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Mobile Controls */}
              <div className="border-t border-border pt-4 space-y-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={toggleTheme}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-muted transition-colors"
                  >
                    {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-amber-400" />}
                    <span className="text-sm">{theme === 'light' ? 'Dark' : 'Light'}</span>
                  </button>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => changeLanguage('tr')}
                    className={cn("px-4 py-2 rounded-lg text-sm transition-colors", i18n.language === 'tr' ? "bg-primary-100 text-primary-700" : "bg-muted")}
                  >
                    TR
                  </button>
                  <button
                    onClick={() => changeLanguage('en')}
                    className={cn("px-4 py-2 rounded-lg text-sm transition-colors", i18n.language === 'en' ? "bg-primary-100 text-primary-700" : "bg-muted")}
                  >
                    EN
                  </button>
                </div>

                <button
                  onClick={logout}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-border hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
