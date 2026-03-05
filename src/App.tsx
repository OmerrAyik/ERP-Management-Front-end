import { useState, Suspense } from 'react';
import { Toaster } from 'sonner';
import { ThemeProvider, useTheme } from '@/context/ThemeContext';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { ProductProvider } from '@/context/ProductContext';
import { Sidebar } from '@/components/Sidebar';
import { Dashboard } from '@/pages/Dashboard';
import { Products } from '@/pages/Products';
import { ProductTypes } from '@/pages/ProductTypes';
import { Categories } from '@/pages/Categories';
import { Inventory } from '@/pages/Inventory';
import { Orders } from '@/pages/Orders';
import { Customers } from '@/pages/Customers';
import { Reports } from '@/pages/Reports';
import { CompanyAdmin } from '@/pages/CompanyAdmin';
import { Login } from '@/pages/Login';
import { Signup } from '@/pages/Signup';
import './i18n';
import type { ViewType } from '@/types';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

// Loading fallback
function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}

function MainApp() {
  const { theme } = useTheme();
  const { isAuthenticated, isLoading } = useAuth();
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');

  if (isLoading) {
    return <LoadingFallback />;
  }

  if (!isAuthenticated) {
    return null; // Handled by AuthWrapper
  }

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onViewChange={setCurrentView} />;
      case 'products':
        return <Products />;
      case 'product-types':
        return <ProductTypes />;
      case 'categories':
        return <Categories />;
      case 'inventory':
        return <Inventory />;
      case 'orders':
        return <Orders />;
      case 'customers':
        return <Customers />;
      case 'reports':
        return <Reports />;
      case 'admin':
        return <CompanyAdmin />;
      default:
        return <Dashboard onViewChange={setCurrentView} />;
    }
  };

  return (
    <div className={cn("min-h-screen bg-background", theme)}>
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />

      <main
        className={cn(
          "min-h-screen transition-all duration-500 ease-out-expo",
          "lg:ml-64 p-4 lg:p-8 pt-20 lg:pt-8"
        )}
      >
        <div
          key={currentView}
          className="max-w-7xl mx-auto animate-fade-in"
          style={{ animationDuration: '400ms' }}
        >
          {renderContent()}
        </div>
      </main>

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: theme === 'dark' ? '#1e2330' : 'white',
            color: theme === 'dark' ? '#e5e7eb' : '#1f2937',
            border: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
            borderRadius: '12px',
            boxShadow: theme === 'dark' ? '0 10px 40px rgba(0,0,0,0.4)' : '0 10px 40px rgba(0,0,0,0.1)',
          },
        }}
      />
    </div>
  );
}

function AuthWrapper() {
  const { isAuthenticated } = useAuth();
  const [showLogin, setShowLogin] = useState(true);

  if (isAuthenticated) {
    return <MainApp />;
  }

  if (showLogin) {
    return <Login onSwitchToSignup={() => setShowLogin(false)} />;
  }

  return <Signup onSwitchToLogin={() => setShowLogin(true)} />;
}

function App() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <ThemeProvider>
        <AuthProvider>
          <ProductProvider>
            <AuthWrapper />
          </ProductProvider>
        </AuthProvider>
      </ThemeProvider>
    </Suspense>
  );
}

export default App;
