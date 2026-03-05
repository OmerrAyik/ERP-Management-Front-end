import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  ArrowRight, 
  Building2,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

interface LoginProps {
  onSwitchToSignup: () => void;
}

export function Login({ onSwitchToSignup }: LoginProps) {
  const { login, isLoading } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await login({ email: formData.email, password: formData.password });
    } catch (error) {
      setErrors({ general: 'Invalid email or password. Try demo@company.com / password' });
    }
  };

  const features = [
    'Product Management',
    'Inventory Tracking',
    'Real-time Analytics',
    'Multi-user Support',
  ];

  return (
    <div className="min-h-screen w-full flex">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-12 bg-background">
        <div className="max-w-md w-full mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8 animate-slide-in-up">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/25">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">ERP System</h1>
              <p className="text-sm text-muted-foreground">Product Management</p>
            </div>
          </div>

          {/* Welcome Text */}
          <div className="mb-8 animate-slide-in-up" style={{ animationDelay: '100ms' }}>
            <h2 className="text-3xl font-bold text-foreground mb-2">
              Welcome back!
            </h2>
            <p className="text-muted-foreground">
              Sign in to access your company dashboard
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div 
              className={cn(
                "relative animate-slide-in-up",
                focusedField === 'email' && "z-10"
              )}
              style={{ animationDelay: '200ms' }}
            >
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Email Address
              </label>
              <div className={cn(
                "relative group transition-all duration-300",
                focusedField === 'email' && "transform scale-[1.02]"
              )}>
                <Mail className={cn(
                  "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-300",
                  focusedField === 'email' ? "text-primary-500" : "text-muted-foreground"
                )} />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="you@company.com"
                  className={cn(
                    "w-full pl-12 pr-4 py-3.5 rounded-xl border bg-card text-foreground",
                    "placeholder:text-muted-foreground/50",
                    "focus:outline-none focus:ring-4 transition-all duration-300",
                    errors.email 
                      ? "border-red-300 focus:ring-red-500/10 focus:border-red-400" 
                      : "border-border focus:ring-primary-500/15 focus:border-primary-500"
                  )}
                />
                {formData.email && !errors.email && (
                  <CheckCircle2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500 animate-scale-in" />
                )}
              </div>
              {errors.email && (
                <p className="text-sm text-red-500 mt-1.5 animate-slide-in-up">{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div 
              className={cn(
                "relative animate-slide-in-up",
                focusedField === 'password' && "z-10"
              )}
              style={{ animationDelay: '300ms' }}
            >
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Password
              </label>
              <div className={cn(
                "relative group transition-all duration-300",
                focusedField === 'password' && "transform scale-[1.02]"
              )}>
                <Lock className={cn(
                  "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-300",
                  focusedField === 'password' ? "text-primary-500" : "text-muted-foreground"
                )} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="••••••••"
                  className={cn(
                    "w-full pl-12 pr-12 py-3.5 rounded-xl border bg-card text-foreground",
                    "placeholder:text-muted-foreground/50",
                    "focus:outline-none focus:ring-4 transition-all duration-300",
                    errors.password 
                      ? "border-red-300 focus:ring-red-500/10 focus:border-red-400" 
                      : "border-border focus:ring-primary-500/15 focus:border-primary-500"
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-muted transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <Eye className="w-5 h-5 text-muted-foreground" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-sm text-red-500 mt-1.5 animate-slide-in-up">{errors.password}</p>
              )}
            </div>

            {/* Remember & Forgot */}
            <div 
              className="flex items-center justify-between animate-slide-in-up"
              style={{ animationDelay: '400ms' }}
            >
              <label className="flex items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 rounded border-border text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  Remember me
                </span>
              </label>
              <button 
                type="button"
                className="text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors"
              >
                Forgot password?
              </button>
            </div>

            {/* Error Message */}
            {errors.general && (
              <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 animate-slide-in-up">
                <p className="text-sm text-red-600 dark:text-red-400">{errors.general}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={cn(
                "w-full flex items-center justify-center gap-2 py-4 rounded-xl",
                "bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold",
                "shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30",
                "transform hover:-translate-y-0.5 transition-all duration-300",
                "disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none",
                "animate-slide-in-up"
              )}
              style={{ animationDelay: '500ms' }}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            {/* Demo Credentials */}
            <div 
              className="p-4 rounded-xl bg-muted/50 border border-border animate-slide-in-up"
              style={{ animationDelay: '600ms' }}
            >
              <p className="text-xs text-muted-foreground text-center">
                <span className="font-medium">Demo:</span> demo@company.com / password
              </p>
            </div>
          </form>

          {/* Sign Up Link */}
          <p 
            className="mt-8 text-center text-muted-foreground animate-slide-in-up"
            style={{ animationDelay: '700ms' }}
          >
            Don't have an account?{' '}
            <button
              onClick={onSwitchToSignup}
              className="text-primary-600 hover:text-primary-700 font-semibold transition-colors"
            >
              Create account
            </button>
          </p>
        </div>
      </div>

      {/* Right Side - Visual */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-purple-800" />
        
        {/* Animated Circles */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-white/10 blur-3xl animate-pulse" />
          <div className="absolute top-1/2 -left-20 w-60 h-60 rounded-full bg-purple-500/20 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute -bottom-20 right-1/4 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-16 py-12 text-white">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Modern ERP Solution</span>
            </div>
            
            <h2 className="text-4xl font-bold mb-4 leading-tight">
              Manage Your Business<br />
              <span className="text-primary-200">Like a Pro</span>
            </h2>
            
            <p className="text-lg text-white/80 max-w-md">
              Streamline your product management, inventory tracking, and business operations with our powerful ERP system.
            </p>
          </div>

          {/* Features */}
          <div className="space-y-3">
            {features.map((feature, index) => (
              <div 
                key={feature}
                className="flex items-center gap-3 animate-slide-in-right"
                style={{ animationDelay: `${800 + index * 100}ms` }}
              >
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-white/90">{feature}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-6">
            {[
              { value: '10K+', label: 'Active Users' },
              { value: '500+', label: 'Companies' },
              { value: '99.9%', label: 'Uptime' },
            ].map((stat, index) => (
              <div 
                key={stat.label}
                className="text-center animate-slide-in-up"
                style={{ animationDelay: `${1200 + index * 100}ms` }}
              >
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-white/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
