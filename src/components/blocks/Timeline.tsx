'use client';

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@rider-ui/rider-ui';

// ============================================
// Timeline Types
// ============================================

export interface TimelineProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  mode?: 'left' | 'right' | 'alternate';
}

/**
 * Timeline Component
 *
 * A vertical timeline for displaying chronological events.
 *
 * @example
 * ```tsx
 * <Timeline>
 *   <TimelineItem>Event 1</TimelineItem>
 *   <TimelineItem>Event 2</TimelineItem>
 * </Timeline>
 * ```
 */
export const Timeline = forwardRef<HTMLDivElement, TimelineProps>(
  ({ mode = 'left', className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn('relative', className)} {...props}>
        {children}
      </div>
    );
  }
);

Timeline.displayName = 'Timeline';

// ============================================
// TimelineItem Types
// ============================================

export interface TimelineItemProps extends HTMLAttributes<HTMLDivElement> {
  media?: JSX.Element;
  isLast?: boolean;
  label?: ReactNode;
  children: ReactNode;
  color?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * TimelineItem Component
 *
 * Individual item within a Timeline.
 */
export const TimelineItem = forwardRef<HTMLDivElement, TimelineItemProps>(
  (
    {
      media,
      isLast = false,
      label,
      color = 'default',
      size = 'md',
      className,
      children,
      ...props
    },
    ref
  ) => {
    const colorClasses = {
      default: 'bg-primary',
      primary: 'bg-primary',
      success: 'bg-green-500',
      warning: 'bg-yellow-500',
      error: 'bg-red-500',
      info: 'bg-blue-500',
    };

    const sizeClasses = {
      sm: 'w-2.5 h-2.5',
      md: 'w-3 h-3',
      lg: 'w-4 h-4',
    };

    return (
      <div ref={ref} className={cn('flex gap-4', className)} {...props}>
        <div className="flex flex-col items-center">
          {media || (
            <div className={cn('rounded-full flex-shrink-0', colorClasses[color], sizeClasses[size])} />
          )}
          {!isLast && (
            <div className="w-0.5 flex-1 bg-border min-h-[24px]" />
          )}
        </div>
        <div className={cn('pb-6', isLast && 'pb-0', 'flex-1 min-w-0')}>
          {label && <div className="text-xs text-muted-foreground mb-1">{label}</div>}
          {children}
        </div>
      </div>
    );
  }
);

TimelineItem.displayName = 'TimelineItem';
