'use client';

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@rider-ui/rider-ui';

// ============================================
// Types
// ============================================

export interface StepperStep {
  id: string;
  label: string;
  description?: string;
  icon?: ReactNode;
}

export interface StepperProps extends HTMLAttributes<HTMLDivElement> {
  steps: StepperStep[];
  currentStep: number;
  orientation?: 'horizontal' | 'vertical';
  onStepClick?: (stepIndex: number) => void;
  clickableCompleted?: boolean;
}

/**
 * Stepper Component
 *
 * Display progress through a multi-step process.
 *
 * @example
 * ```tsx
 * <Stepper
 *   steps={[
 *     { id: 'details', label: 'Details' },
 *     { id: 'payment', label: 'Payment' },
 *     { id: 'confirm', label: 'Confirm' },
 *   ]}
 *   currentStep={1}
 * />
 * ```
 */
export const Stepper = forwardRef<HTMLDivElement, StepperProps>(
  (
    {
      className,
      steps,
      currentStep,
      orientation = 'horizontal',
      onStepClick,
      clickableCompleted = true,
      ...props
    },
    ref
  ) => {
    const getStepStatus = (index: number): 'completed' | 'current' | 'upcoming' => {
      if (index < currentStep) return 'completed';
      if (index === currentStep) return 'current';
      return 'upcoming';
    };

    const isHorizontal = orientation === 'horizontal';

    return (
      <div
        ref={ref}
        className={cn('flex', isHorizontal ? 'flex-row items-start' : 'flex-col', className)}
        {...props}
      >
        {steps.map((step, index) => {
          const status = getStepStatus(index);
          const isLast = index === steps.length - 1;
          const isClickable = onStepClick && (clickableCompleted ? status === 'completed' : false);

          return (
            <div
              key={step.id}
              className={cn('flex', isHorizontal ? 'flex-1 flex-row items-start' : 'flex-col')}
            >
              <div className={cn('flex', isHorizontal ? 'flex-col items-center' : 'flex-row items-start gap-4')}>
                <button
                  type="button"
                  onClick={() => isClickable && onStepClick?.(index)}
                  disabled={!isClickable}
                  className={cn(
                    'flex items-center justify-center rounded-full text-sm font-medium transition-colors h-10 w-10',
                    status === 'completed' && 'bg-primary text-primary-foreground',
                    status === 'current' && 'border-2 border-primary bg-background text-primary',
                    status === 'upcoming' && 'border-2 border-muted bg-background text-muted-foreground',
                    isClickable && 'cursor-pointer hover:opacity-80',
                    !isClickable && 'cursor-default'
                  )}
                >
                  {status === 'completed' ? (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : step.icon ? (
                    step.icon
                  ) : (
                    index + 1
                  )}
                </button>

                <div className={cn(isHorizontal ? 'mt-2 text-center' : '')}>
                  <p className={cn('text-sm font-medium', status === 'current' ? 'text-foreground' : 'text-muted-foreground')}>
                    {step.label}
                  </p>
                  {step.description && (
                    <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
                  )}
                </div>
              </div>

              {!isLast && (
                <div
                  className={cn(
                    isHorizontal ? 'flex-1 h-0.5 mx-4 mt-5 self-start' : 'w-0.5 h-8 ml-5 my-2',
                    status === 'completed' ? 'bg-primary' : 'bg-muted'
                  )}
                />
              )}
            </div>
          );
        })}
      </div>
    );
  }
);

Stepper.displayName = 'Stepper';
