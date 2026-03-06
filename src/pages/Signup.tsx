import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Building2,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Users,
  Shield,
  Globe
} from 'lucide-react';

interface SignupProps {
  onSwitchToLogin: () => void;
}

interface StepProps {
  formData: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
    companyName: string;
  };
  setFormData: React.Dispatch<React.SetStateAction<StepProps['formData']>>;
  errors: Record<string, string>;
  focusedField: string | null;
  setFocusedField: (field: string | null) => void;
  showPassword: boolean;
  setShowPassword: (show: boolean) => void;
  showConfirmPassword: boolean;
  setShowConfirmPassword: (show: boolean) => void;
  t: (key: string) => string;
}

function PersonalInfoStep({ formData, setFormData, errors, focusedField, setFocusedField, t }: StepProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">{t('auth.signup.firstName')}</label>
          <div className={cn(
            "relative transition-all duration-300",
            focusedField === 'firstName' && "transform scale-[1.02]"
          )}>
            <User className={cn(
              "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors",
              focusedField === 'firstName' ? "text-primary-500" : "text-muted-foreground"
            )} />
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
              onFocus={() => setFocusedField('firstName')}
              onBlur={() => setFocusedField(null)}
              placeholder={t('auth.signup.firstNamePlaceholder')}
              className={cn(
                "w-full pl-12 pr-4 py-3.5 rounded-xl border bg-card text-foreground",
                "focus:outline-none focus:ring-4 focus:ring-primary-500/15 focus:border-primary-500 transition-all",
                errors.firstName && "border-red-300 focus:ring-red-500/10 focus:border-red-400"
              )}
            />
          </div>
          {errors.firstName && <p className="text-sm text-red-500 mt-1">{errors.firstName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">{t('auth.signup.lastName')}</label>
          <div className={cn(
            "relative transition-all duration-300",
            focusedField === 'lastName' && "transform scale-[1.02]"
          )}>
            <User className={cn(
              "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors",
              focusedField === 'lastName' ? "text-primary-500" : "text-muted-foreground"
            )} />
            <input
              type="text"
              value={formData.lastName}
              onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
              onFocus={() => setFocusedField('lastName')}
              onBlur={() => setFocusedField(null)}
              placeholder={t('auth.signup.lastNamePlaceholder')}
              className={cn(
                "w-full pl-12 pr-4 py-3.5 rounded-xl border bg-card text-foreground",
                "focus:outline-none focus:ring-4 focus:ring-primary-500/15 focus:border-primary-500 transition-all",
                errors.lastName && "border-red-300 focus:ring-red-500/10 focus:border-red-400"
              )}
            />
          </div>
          {errors.lastName && <p className="text-sm text-red-500 mt-1">{errors.lastName}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5">{t('auth.signup.email')}</label>
        <div className={cn(
          "relative transition-all duration-300",
          focusedField === 'email' && "transform scale-[1.02]"
        )}>
          <Mail className={cn(
            "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors",
            focusedField === 'email' ? "text-primary-500" : "text-muted-foreground"
          )} />
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            placeholder={t('auth.signup.emailPlaceholder')}
            className={cn(
              "w-full pl-12 pr-4 py-3.5 rounded-xl border bg-card text-foreground",
              "focus:outline-none focus:ring-4 focus:ring-primary-500/15 focus:border-primary-500 transition-all",
              errors.email && "border-red-300 focus:ring-red-500/10 focus:border-red-400"
            )}
          />
        </div>
        {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
      </div>
    </div>
  );
}

function PasswordStep({ formData, setFormData, errors, focusedField, setFocusedField, showPassword, setShowPassword, showConfirmPassword, setShowConfirmPassword, t }: StepProps) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5">{t('auth.signup.password')}</label>
        <div className={cn(
          "relative transition-all duration-300",
          focusedField === 'password' && "transform scale-[1.02]"
        )}>
          <Lock className={cn(
            "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors",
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
              "focus:outline-none focus:ring-4 focus:ring-primary-500/15 focus:border-primary-500 transition-all",
              errors.password && "border-red-300 focus:ring-red-500/10 focus:border-red-400"
            )}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-muted transition-colors"
          >
            {showPassword ? <EyeOff className="w-5 h-5 text-muted-foreground" /> : <Eye className="w-5 h-5 text-muted-foreground" />}
          </button>
        </div>
        {errors.password && <p className="text-sm text-red-500 mt-1">{errors.password}</p>}

        {/* Password Strength */}
        <div className="mt-2 flex gap-1">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={cn(
                "h-1 flex-1 rounded-full transition-all duration-300",
                formData.password.length >= i * 2 ? "bg-green-500" : "bg-muted"
              )}
            />
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          {t('auth.signup.passwordHint')}
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5">{t('auth.signup.confirmPassword')}</label>
        <div className={cn(
          "relative transition-all duration-300",
          focusedField === 'confirmPassword' && "transform scale-[1.02]"
        )}>
          <Lock className={cn(
            "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors",
            focusedField === 'confirmPassword' ? "text-primary-500" : "text-muted-foreground"
          )} />
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            value={formData.confirmPassword}
            onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
            onFocus={() => setFocusedField('confirmPassword')}
            onBlur={() => setFocusedField(null)}
            placeholder="••••••••"
            className={cn(
              "w-full pl-12 pr-12 py-3.5 rounded-xl border bg-card text-foreground",
              "focus:outline-none focus:ring-4 focus:ring-primary-500/15 focus:border-primary-500 transition-all",
              errors.confirmPassword && "border-red-300 focus:ring-red-500/10 focus:border-red-400"
            )}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-muted transition-colors"
          >
            {showConfirmPassword ? <EyeOff className="w-5 h-5 text-muted-foreground" /> : <Eye className="w-5 h-5 text-muted-foreground" />}
          </button>
        </div>
        {errors.confirmPassword && <p className="text-sm text-red-500 mt-1">{errors.confirmPassword}</p>}
      </div>
    </div>
  );
}

function CompanyStep({ formData, setFormData, errors, focusedField, setFocusedField, t }: StepProps) {
  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-800 flex items-center justify-center">
            <Building2 className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <p className="font-medium text-foreground">{t('auth.signup.companyInfo')}</p>
            <p className="text-sm text-muted-foreground">{t('auth.signup.companyInfoDesc')}</p>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5">{t('auth.signup.companyName')} *</label>
        <div className={cn(
          "relative transition-all duration-300",
          focusedField === 'companyName' && "transform scale-[1.02]"
        )}>
          <Building2 className={cn(
            "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors",
            focusedField === 'companyName' ? "text-primary-500" : "text-muted-foreground"
          )} />
          <input
            type="text"
            value={formData.companyName}
            onChange={(e) => setFormData(prev => ({ ...prev, companyName: e.target.value }))}
            onFocus={() => setFocusedField('companyName')}
            onBlur={() => setFocusedField(null)}
            placeholder={t('auth.signup.companyNamePlaceholder')}
            className={cn(
              "w-full pl-12 pr-4 py-3.5 rounded-xl border bg-card text-foreground",
              "focus:outline-none focus:ring-4 focus:ring-primary-500/15 focus:border-primary-500 transition-all",
              errors.companyName && "border-red-300 focus:ring-red-500/10 focus:border-red-400"
            )}
          />
        </div>
        {errors.companyName && <p className="text-sm text-red-500 mt-1">{errors.companyName}</p>}
      </div>

      <div className="p-4 rounded-xl bg-muted/50 border border-border">
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Note:</span> {t('auth.signup.companyAdminNote')}
        </p>
      </div>
    </div>
  );
}

export function Signup({ onSwitchToLogin }: SignupProps) {
  const { signup, isLoading } = useAuth();
  const { t, i18n } = useTranslation();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const currentLang = i18n.language;

  const toggleLanguage = () => {
    const newLang = currentLang === 'tr' ? 'en' : 'tr';
    i18n.changeLanguage(newLang);
  };

  const steps = [
    { number: 1, title: t('auth.signup.step1'), component: PersonalInfoStep },
    { number: 2, title: t('auth.signup.step2'), component: PasswordStep },
    { number: 3, title: t('auth.signup.step3'), component: CompanyStep },
  ];

  const validateStep = () => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = t('auth.signup.firstNameRequired');
      if (!formData.lastName.trim()) newErrors.lastName = t('auth.signup.lastNameRequired');
      if (!formData.email.trim()) {
        newErrors.email = t('auth.signup.emailRequired');
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = t('auth.signup.emailInvalid');
      }
    }

    if (step === 2) {
      if (!formData.password) {
        newErrors.password = t('auth.signup.passwordRequired');
      } else if (formData.password.length < 8) {
        newErrors.password = t('auth.signup.passwordLength');
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = t('auth.signup.passwordMismatch');
      }
    }

    if (step === 3) {
      if (!formData.companyName.trim()) newErrors.companyName = t('auth.signup.companyRequired');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep() && step < 3) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep()) return;

    try {
      await signup({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
        companyName: formData.companyName,
      });
    } catch (error: any) {
      setErrors({ general: error.message });
    }
  };

  const CurrentStepComponent = steps[step - 1].component;

  const benefits = [
    { icon: TrendingUp, title: t('auth.signup.benefit1Title'), desc: t('auth.signup.benefit1Desc') },
    { icon: Users, title: t('auth.signup.benefit2Title'), desc: t('auth.signup.benefit2Desc') },
    { icon: Shield, title: t('auth.signup.benefit3Title'), desc: t('auth.signup.benefit3Desc') },
  ];

  return (
    <div className="min-h-screen w-full flex">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-12 bg-background">
        <div className="max-w-md w-full mx-auto">
          {/* Top Bar: Logo + Language Toggle */}
          <div className="flex items-center justify-between mb-6 animate-slide-in-up">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/25">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">{t('app.name')}</h1>
                <p className="text-sm text-muted-foreground">{t('app.subtitle')}</p>
              </div>
            </div>

            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-xl",
                "border border-border bg-card hover:bg-muted",
                "text-sm font-medium text-foreground",
                "transition-all duration-300 hover:shadow-md",
                "animate-slide-in-up"
              )}
              style={{ animationDelay: '50ms' }}
              title={t('language.select')}
            >
              <Globe className="w-4 h-4 text-primary-500" />
              <span className="font-semibold">{currentLang === 'tr' ? 'TR' : 'EN'}</span>
              <span className="text-muted-foreground">|</span>
              <span className="text-muted-foreground hover:text-foreground">{currentLang === 'tr' ? 'EN' : 'TR'}</span>
            </button>
          </div>

          {/* Welcome */}
          <div className="mb-6 animate-slide-in-up" style={{ animationDelay: '100ms' }}>
            <h2 className="text-3xl font-bold text-foreground mb-2">
              {t('auth.signup.title')}
            </h2>
            <p className="text-muted-foreground">
              {t('auth.signup.subtitle')}
            </p>
          </div>

          {/* Step Indicator */}
          <div className="flex items-center gap-2 mb-8 animate-slide-in-up" style={{ animationDelay: '200ms' }}>
            {steps.map((s, i) => (
              <div key={s.number} className="flex items-center">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300",
                  step >= s.number
                    ? "bg-primary-600 text-white"
                    : "bg-muted text-muted-foreground"
                )}>
                  {step > s.number ? <CheckCircle2 className="w-4 h-4" /> : s.number}
                </div>
                <span className={cn(
                  "ml-2 text-sm hidden sm:block transition-colors",
                  step >= s.number ? "text-foreground font-medium" : "text-muted-foreground"
                )}>
                  {s.title}
                </span>
                {i < steps.length - 1 && (
                  <div className={cn(
                    "w-8 h-0.5 mx-2 transition-colors",
                    step > s.number ? "bg-primary-600" : "bg-muted"
                  )} />
                )}
              </div>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="animate-slide-in-up" style={{ animationDelay: '300ms' }}>
              <CurrentStepComponent
                formData={formData}
                setFormData={setFormData}
                errors={errors}
                focusedField={focusedField}
                setFocusedField={setFocusedField}
                showPassword={showPassword}
                setShowPassword={setShowPassword}
                showConfirmPassword={showConfirmPassword}
                setShowConfirmPassword={setShowConfirmPassword}
                t={t}
              />
            </div>

            {/* Error */}
            {errors.general && (
              <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 animate-slide-in-up">
                <p className="text-sm text-red-600 dark:text-red-400">{errors.general}</p>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-3 animate-slide-in-up" style={{ animationDelay: '400ms' }}>
              {step > 1 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl border border-border bg-card text-foreground font-semibold hover:bg-muted transition-all"
                >
                  <ArrowLeft className="w-5 h-5" />
                  {t('auth.signup.back')}
                </button>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold shadow-lg shadow-primary-500/25 hover:shadow-xl transition-all"
                >
                  {t('auth.signup.continue')}
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isLoading}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl",
                    "bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold",
                    "shadow-lg shadow-primary-500/25 hover:shadow-xl transition-all",
                    "disabled:opacity-70 disabled:cursor-not-allowed"
                  )}
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      {t('auth.signup.createAccount')}
                      <Sparkles className="w-5 h-5" />
                    </>
                  )}
                </button>
              )}
            </div>
          </form>

          {/* Login Link */}
          <p className="mt-8 text-center text-muted-foreground animate-slide-in-up" style={{ animationDelay: '500ms' }}>
            {t('auth.signup.hasAccount')}{' '}
            <button
              onClick={onSwitchToLogin}
              className="text-primary-600 hover:text-primary-700 font-semibold transition-colors"
            >
              {t('auth.signup.signIn')}
            </button>
          </p>
        </div>
      </div>

      {/* Right Side - Visual */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-primary-700 to-blue-800" />

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-white/10 blur-3xl animate-pulse" />
          <div className="absolute top-1/3 -right-20 w-60 h-60 rounded-full bg-purple-500/20 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute -bottom-10 left-1/4 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative z-10 flex flex-col justify-center px-16 py-12 text-white">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 w-fit">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">{t('auth.signup.badge')}</span>
          </div>

          <h2 className="text-4xl font-bold mb-4 leading-tight">
            {t('auth.signup.heroTitle1')}<br />
            <span className="text-primary-200">{t('auth.signup.heroTitle2')}</span>
          </h2>

          <p className="text-lg text-white/80 max-w-md mb-12">
            {t('auth.signup.heroDescription')}
          </p>

          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 animate-slide-in-right"
                style={{ animationDelay: `${600 + index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center">
                  <benefit.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold">{benefit.title}</p>
                  <p className="text-sm text-white/70">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
