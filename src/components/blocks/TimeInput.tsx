'use client';

import { forwardRef, type InputHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@rider-ui/rider-ui';

// ============================================
// Types
// ============================================

export interface TimeInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  size?: 'sm' | 'md' | 'lg';
  format?: '12h' | '24h';
  minuteStep?: number;
  invalid?: boolean;
  icon?: ReactNode;
  showIcon?: boolean;
}

/**
 * TimeInput Component
 *
 * A styled input for selecting time values.
 *
 * @example
 * ```tsx
 * <TimeInput
 *   value="09:30"
 *   onChange={(e) => setTime(e.target.value)}
 * />
 * ```
 */
export const TimeInput = forwardRef<HTMLInputElement, TimeInputProps>(
  (
    {
      size = 'md',
      format = '24h',
      minuteStep = 1,
      invalid = false,
      icon,
      showIcon = true,
      className,
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      sm: 'h-9 text-sm px-3',
      md: 'h-11 px-4',
      lg: 'h-14 text-lg px-4',
    };

    const defaultIcon = (
      <svg className="w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    );

    return (
      <div className="relative">
        <input
          ref={ref}
          type="time"
          step={minuteStep * 60}
          className={cn(
            'w-full rounded-xl border bg-background outline-none transition-colors',
            sizeClasses[size],
            invalid
              ? 'border-destructive focus:border-destructive focus:ring-1 focus:ring-destructive'
              : 'border-input focus:border-primary focus:ring-1 focus:ring-primary',
            showIcon && 'pr-10',
            className
          )}
          {...props}
        />
        {showIcon && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            {icon || defaultIcon}
          </span>
        )}
      </div>
    );
  }
);

TimeInput.displayName = 'TimeInput';

// ============================================
// TimeInputRange
// ============================================

export interface TimeInputRangeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  startValue?: string;
  endValue?: string;
  onStartChange?: (value: string) => void;
  onEndChange?: (value: string) => void;
  startPlaceholder?: string;
  endPlaceholder?: string;
  separator?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

export const TimeInputRange = forwardRef<HTMLDivElement, TimeInputRangeProps>(
  (
    {
      startValue,
      endValue,
      onStartChange,
      onEndChange,
      startPlaceholder,
      endPlaceholder,
      separator = 'to',
      size = 'md',
      disabled = false,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div ref={ref} className={cn('flex items-center gap-2', className)} {...props}>
        <TimeInput
          value={startValue}
          onChange={(e) => onStartChange?.(e.target.value)}
          placeholder={startPlaceholder}
          size={size}
          disabled={disabled}
        />
        <span className="text-muted-foreground flex-shrink-0">{separator}</span>
        <TimeInput
          value={endValue}
          onChange={(e) => onEndChange?.(e.target.value)}
          placeholder={endPlaceholder}
          size={size}
          disabled={disabled}
        />
      </div>
    );
  }
);

TimeInputRange.displayName = 'TimeInputRange';
