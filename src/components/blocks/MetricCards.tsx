'use client';

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn, Card } from '@rider-ui/rider-ui';

// ============================================
// MetricCard Types
// ============================================

export interface Metric {
  label: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease' | 'neutral';
  };
  icon?: ReactNode;
  description?: string;
}

export interface MetricCardsProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Metrics to display
   */
  metrics: Metric[];
  /**
   * Number of columns
   */
  columns?: 2 | 3 | 4;
}

/**
 * MetricCards Block
 *
 * Grid of metric/stat cards for dashboards.
 *
 * @example
 * ```tsx
 * <MetricCards
 *   metrics={[
 *     { label: 'Total Revenue', value: '$45,231', change: { value: 12, type: 'increase' }, icon: <DollarSign /> },
 *     { label: 'Subscriptions', value: 2350, change: { value: 5, type: 'increase' } },
 *   ]}
 * />
 * ```
 */
export const MetricCards = forwardRef<HTMLDivElement, MetricCardsProps>(
  ({ className, metrics, columns = 4, ...props }, ref) => {
    const gridCols = {
      2: 'md:grid-cols-2',
      3: 'md:grid-cols-3',
      4: 'md:grid-cols-2 lg:grid-cols-4',
    };

    return (
      <div
        ref={ref}
        className={cn('grid gap-4', gridCols[columns], className)}
        {...props}
      >
        {metrics.map((metric, index) => (
          <MetricCard key={index} metric={metric} />
        ))}
      </div>
    );
  }
);

MetricCards.displayName = 'MetricCards';

// ============================================
// Single MetricCard
// ============================================

interface MetricCardProps {
  metric: Metric;
}

function MetricCard({ metric }: MetricCardProps) {
  const changeColors = {
    increase: 'text-green-600',
    decrease: 'text-red-600',
    neutral: 'text-muted-foreground',
  };

  const changeIcons = {
    increase: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
      </svg>
    ),
    decrease: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 7L7 17M7 17h10M7 17V7" />
      </svg>
    ),
    neutral: null,
  };

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">
            {metric.label}
          </p>
          <p className="text-2xl font-bold">{metric.value}</p>
        </div>
        {metric.icon && (
          <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground">
            {metric.icon}
          </div>
        )}
      </div>

      {(metric.change || metric.description) && (
        <div className="mt-4">
          {metric.change && (
            <div className={cn('flex items-center gap-1 text-sm', changeColors[metric.change.type])}>
              {changeIcons[metric.change.type]}
              <span>
                {metric.change.value > 0 ? '+' : ''}{metric.change.value}%
              </span>
              <span className="text-muted-foreground">from last month</span>
            </div>
          )}
          {metric.description && (
            <p className="text-sm text-muted-foreground">{metric.description}</p>
          )}
        </div>
      )}
    </Card>
  );
}
