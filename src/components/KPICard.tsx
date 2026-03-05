import { cn } from '@/lib/utils';
import { useCountUp } from '@/hooks';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  change?: number;
  changeLabel?: string;
  icon: React.ElementType;
  iconBg: string;
  delay?: number;
  isVisible?: boolean;
  decimals?: number;
}

export function KPICard({
  title,
  value,
  prefix = '',
  suffix = '',
  change,
  changeLabel,
  icon: Icon,
  iconBg,
  delay = 0,
  isVisible = true,
  decimals = 0,
}: KPICardProps) {
  const { formattedValue } = useCountUp({
    end: value,
    duration: 1200,
    delay: delay + 300,
    prefix,
    suffix,
    decimals,
    enabled: isVisible,
  });

  const isPositive = change && change > 0;
  const isNegative = change && change < 0;
  const isNeutral = change === 0;

  return (
    <div
      className={cn(
        "kpi-card relative bg-card rounded-2xl p-5 lg:p-6 border border-border",
        "shadow-soft hover:shadow-soft-lg",
        "animate-slide-in-up"
      )}
      style={{ 
        animationDelay: `${delay}ms`,
        animationFillMode: 'both'
      }}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/5 via-transparent to-primary-500/5 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      <div className="relative flex items-start justify-between">
        <div className={cn("w-10 h-10 lg:w-12 lg:h-12 rounded-xl flex items-center justify-center shadow-lg transition-transform duration-300", iconBg)}>
          <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
        </div>

        {change !== undefined && (
          <div className={cn(
            "flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
            isPositive && "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
            isNegative && "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
            isNeutral && "bg-muted text-muted-foreground"
          )}>
            {isPositive && <TrendingUp className="w-3 h-3" />}
            {isNegative && <TrendingDown className="w-3 h-3" />}
            {isNeutral && <Minus className="w-3 h-3" />}
            <span>{Math.abs(change)}%</span>
          </div>
        )}
      </div>

      <div className="mt-4">
        <h3 className="text-2xl lg:text-3xl font-bold text-foreground tracking-tight">
          {formattedValue}
        </h3>
        <p className="text-sm text-muted-foreground mt-1">{title}</p>
        {changeLabel && (
          <p className="text-xs text-muted-foreground/70 mt-1">{changeLabel}</p>
        )}
      </div>
    </div>
  );
}
