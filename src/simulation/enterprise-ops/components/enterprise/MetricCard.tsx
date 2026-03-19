import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  variant?: 'default' | 'critical' | 'warning' | 'success' | 'info';
  icon?: React.ReactNode;
  onClick?: () => void;
}

export function MetricCard({ 
  title, 
  value, 
  subtitle, 
  trend, 
  trendValue,
  variant = 'default',
  icon,
  onClick 
}: MetricCardProps) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  
  return (
    <Card 
      variant={variant === 'default' ? 'metric' : variant}
      className={cn(
        "transition-all",
        onClick && "cursor-pointer hover:scale-[1.02]"
      )}
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center justify-between">
          <span className="metric-label">{title}</span>
          {icon && <span className="text-muted-foreground">{icon}</span>}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="metric-value animate-counter-up">{value}</div>
        <div className="flex items-center justify-between mt-2">
          {subtitle && (
            <span className="text-sm text-muted-foreground">{subtitle}</span>
          )}
          {trend && trendValue && (
            <div className={cn(
              "flex items-center gap-1 text-sm",
              trend === 'up' && variant === 'critical' && "text-critical",
              trend === 'up' && variant !== 'critical' && "text-success",
              trend === 'down' && variant === 'critical' && "text-success",
              trend === 'down' && variant !== 'critical' && "text-critical",
              trend === 'neutral' && "text-muted-foreground"
            )}>
              <TrendIcon className="w-3 h-3" />
              <span>{trendValue}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

interface ProgressMetricProps {
  title: string;
  current: number;
  max: number;
  label?: string;
  variant?: 'default' | 'critical' | 'warning' | 'success';
}

export function ProgressMetric({ title, current, max, label, variant = 'default' }: ProgressMetricProps) {
  const percentage = Math.round((current / max) * 100);
  
  return (
    <Card variant="default">
      <CardHeader className="pb-2">
        <CardTitle className="metric-label">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-semibold">{current}</span>
          <span className="text-muted-foreground">/ {max}</span>
        </div>
        <div className="progress-bar mt-3">
          <div 
            className={cn(
              "progress-bar-fill",
              variant === 'critical' && "bg-critical",
              variant === 'warning' && "bg-warning",
              variant === 'success' && "bg-success",
              variant === 'default' && "bg-primary"
            )}
            style={{ width: `${percentage}%` }}
          />
        </div>
        {label && (
          <span className="text-xs text-muted-foreground mt-2 block">{label}</span>
        )}
      </CardContent>
    </Card>
  );
}
