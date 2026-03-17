'use client';

import {
  forwardRef,
  useState,
  useCallback,
  type HTMLAttributes,
} from 'react';
import { cn } from '@rider-ui/rider-ui';

// ============================================
// Calendar Utilities
// ============================================

const WEEK_DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const;

function getDaysInMonth(date: Date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  return {
    daysInMonth: lastDay.getDate(),
    startingDay: firstDay.getDay(),
  };
}

function isSameDay(date1: Date | null | undefined, date2: Date | null | undefined): boolean {
  if (!date1 || !date2) return false;
  return date1.toDateString() === date2.toDateString();
}

function isToday(date: Date): boolean {
  return isSameDay(date, new Date());
}

function addMonths(date: Date, months: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + months, 1);
}

function getMonthName(date: Date, locale: string = 'en-US'): string {
  return date.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
}

// ============================================
// Calendar Types
// ============================================

export interface CalendarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value?: Date | Date[] | null;
  onChange?: (date: Date | Date[]) => void;
  dateViewCount?: 1 | 2;
  multipleSelection?: boolean;
  disabledDate?: (date: Date) => boolean;
  minDate?: Date;
  maxDate?: Date;
  locale?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Calendar Component
 *
 * A calendar component for selecting dates.
 *
 * @example
 * ```tsx
 * <Calendar
 *   value={selectedDate}
 *   onChange={(date) => setSelectedDate(date)}
 * />
 * ```
 */
export const Calendar = forwardRef<HTMLDivElement, CalendarProps>(
  (
    {
      value,
      onChange,
      dateViewCount = 1,
      multipleSelection = false,
      disabledDate,
      minDate,
      maxDate,
      locale = 'en-US',
      size = 'md',
      className,
      ...props
    },
    ref
  ) => {
    const [currentMonth, setCurrentMonth] = useState(
      value instanceof Date ? value : new Date()
    );

    const sizeClasses = {
      sm: 'text-sm',
      md: '',
      lg: 'text-lg',
    };

    const isSelected = useCallback(
      (day: number, monthOffset: number = 0) => {
        const date = new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth() + monthOffset,
          day
        );
        if (Array.isArray(value)) {
          return value.some((v) => isSameDay(v, date));
        }
        return isSameDay(value, date);
      },
      [value, currentMonth]
    );

    const isDisabled = useCallback(
      (day: number, monthOffset: number = 0) => {
        const date = new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth() + monthOffset,
          day
        );
        if (disabledDate?.(date)) return true;
        if (minDate && date < minDate) return true;
        if (maxDate && date > maxDate) return true;
        return false;
      },
      [currentMonth, disabledDate, minDate, maxDate]
    );

    const handleSelect = useCallback(
      (day: number, monthOffset: number = 0) => {
        const date = new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth() + monthOffset,
          day
        );
        if (isDisabled(day, monthOffset)) return;

        if (multipleSelection && Array.isArray(value)) {
          const exists = value.some((v) => isSameDay(v, date));
          if (exists) {
            onChange?.(value.filter((v) => !isSameDay(v, date)));
          } else {
            onChange?.([...value, date]);
          }
        } else {
          onChange?.(date);
        }
      },
      [currentMonth, isDisabled, multipleSelection, value, onChange]
    );

    const renderMonth = (monthOffset: number = 0) => {
      const viewDate = addMonths(currentMonth, monthOffset);
      const { daysInMonth, startingDay } = getDaysInMonth(viewDate);
      const monthName = getMonthName(viewDate, locale);

      return (
        <div className="w-72" key={monthOffset}>
          <div className="text-center font-semibold mb-4">{monthName}</div>
          <div className="grid grid-cols-7 gap-1 mb-2">
            {WEEK_DAYS.map((day) => (
              <div key={day} className="text-center text-xs text-muted-foreground font-medium py-1">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {[...Array(startingDay)].map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {[...Array(daysInMonth)].map((_, i) => {
              const day = i + 1;
              const date = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
              const disabled = isDisabled(day, monthOffset);
              const selected = isSelected(day, monthOffset);
              const today = isToday(date);

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleSelect(day, monthOffset)}
                  disabled={disabled}
                  className={cn(
                    'p-2 text-sm rounded-lg transition-colors flex items-center justify-center',
                    selected && 'bg-primary text-primary-foreground',
                    !selected && !disabled && 'hover:bg-muted cursor-pointer',
                    today && 'font-bold',
                    disabled && 'text-muted-foreground/50 cursor-not-allowed'
                  )}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      );
    };

    return (
      <div
        ref={ref}
        className={cn(
          'bg-card border rounded-2xl p-4 inline-block',
          sizeClasses[size],
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between mb-4">
          <button
            type="button"
            onClick={() => setCurrentMonth(addMonths(currentMonth, -1))}
            className="p-1 hover:bg-muted rounded transition-colors"
            aria-label="Previous month"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            className="p-1 hover:bg-muted rounded transition-colors"
            aria-label="Next month"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        <div className={cn('flex', dateViewCount === 2 && 'gap-8')}>
          {renderMonth(0)}
          {dateViewCount === 2 && renderMonth(1)}
        </div>
      </div>
    );
  }
);

Calendar.displayName = 'Calendar';
