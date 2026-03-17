'use client';

import {
  forwardRef,
  useState,
  useRef,
  useEffect,
  type HTMLAttributes,
} from 'react';
import { cn } from '@rider-ui/rider-ui';
import { Calendar } from './Calendar';

// ============================================
// Utilities
// ============================================

function formatDate(date: Date | null, format: string = 'YYYY-MM-DD'): string {
  if (!date) return '';
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return format.replace('YYYY', String(year)).replace('MM', month).replace('DD', day);
}

// ============================================
// DatePicker Types
// ============================================

export interface DatePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value?: Date | null;
  onChange?: (date: Date | null) => void;
  placeholder?: string;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  inputFormat?: string;
  clearable?: boolean;
  disabledDate?: (date: Date) => boolean;
  minDate?: Date;
  maxDate?: Date;
  invalid?: boolean;
}

/**
 * DatePicker Component
 *
 * An input that opens a calendar popup for date selection.
 *
 * @example
 * ```tsx
 * <DatePicker
 *   value={date}
 *   onChange={setDate}
 *   placeholder="Select date"
 * />
 * ```
 */
export const DatePicker = forwardRef<HTMLDivElement, DatePickerProps>(
  (
    {
      value,
      onChange,
      placeholder = 'Select date',
      disabled = false,
      size = 'md',
      inputFormat = 'YYYY-MM-DD',
      clearable = true,
      disabledDate,
      minDate,
      maxDate,
      invalid = false,
      className,
      ...props
    },
    _ref
  ) => {
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const sizeClasses = {
      sm: 'h-9 text-sm px-3',
      md: 'h-11 px-4',
      lg: 'h-14 text-lg px-4',
    };

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setOpen(false);
        }
      };
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (date: Date | Date[]) => {
      if (!Array.isArray(date)) {
        onChange?.(date);
        setOpen(false);
      }
    };

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation();
      onChange?.(null);
    };

    return (
      <div ref={containerRef} className={cn('relative', className)} {...props}>
        <div className="relative" onClick={() => !disabled && setOpen(!open)}>
          <input
            type="text"
            value={formatDate(value ?? null, inputFormat)}
            readOnly
            disabled={disabled}
            placeholder={placeholder}
            className={cn(
              'w-full rounded-xl border bg-background outline-none transition-colors pr-10',
              sizeClasses[size],
              invalid
                ? 'border-destructive focus:border-destructive'
                : 'border-input focus:border-primary focus:ring-1 focus:ring-primary',
              disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
            )}
          />
          {value && clearable && !disabled ? (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Clear date"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          ) : (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </span>
          )}
        </div>

        {open && (
          <div className="absolute top-full left-0 mt-2 z-50">
            <Calendar
              value={value}
              onChange={handleSelect}
              disabledDate={disabledDate}
              minDate={minDate}
              maxDate={maxDate}
            />
          </div>
        )}
      </div>
    );
  }
);

DatePicker.displayName = 'DatePicker';
