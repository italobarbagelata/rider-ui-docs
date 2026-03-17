'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { cn, Container, Button } from '@rider-ui/rider-ui';

// ============================================
// CTA Types
// ============================================

export interface CTAProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * CTA title
   */
  title: string;
  /**
   * CTA description
   */
  description?: string;
  /**
   * Primary action
   */
  primaryAction?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  /**
   * Secondary action
   */
  secondaryAction?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  /**
   * Layout alignment
   */
  align?: 'center' | 'left' | 'between';
  /**
   * Visual variant
   */
  variant?: 'default' | 'primary' | 'muted' | 'gradient';
}

const variantClasses = {
  default: 'bg-background',
  primary: 'bg-primary text-primary-foreground',
  muted: 'bg-muted/50',
  gradient: 'bg-gradient-to-r from-primary to-primary/80 text-primary-foreground',
};

/**
 * CTA Block
 *
 * Call-to-action section.
 *
 * @example
 * ```tsx
 * <CTA
 *   title="Ready to get started?"
 *   description="Join thousands of satisfied customers"
 *   primaryAction={{ label: 'Start free trial', href: '/signup' }}
 *   variant="primary"
 * />
 * ```
 */
export const CTA = forwardRef<HTMLDivElement, CTAProps>(
  (
    {
      className,
      variant = 'default',
      title,
      description,
      primaryAction,
      secondaryAction,
      align = 'center',
      ...props
    },
    ref
  ) => {
    const isPrimary = variant === 'primary' || variant === 'gradient';

    return (
      <section
        ref={ref}
        className={cn('py-16 md:py-24', variantClasses[variant], className)}
        {...props}
      >
        <Container>
          <div
            className={cn(
              'flex flex-col gap-6',
              align === 'center' && 'items-center text-center',
              align === 'left' && 'items-start',
              align === 'between' && 'md:flex-row md:items-center md:justify-between'
            )}
          >
            <div className={align === 'between' ? 'md:max-w-2xl' : 'max-w-2xl'}>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {title}
              </h2>
              {description && (
                <p className={cn(
                  'mt-4 text-lg',
                  isPrimary ? 'text-primary-foreground/80' : 'text-muted-foreground'
                )}>
                  {description}
                </p>
              )}
            </div>

            {(primaryAction || secondaryAction) && (
              <div className="flex flex-wrap gap-4">
                {primaryAction && (
                  <Button
                    variant={isPrimary ? 'secondary' : 'primary'}
                    size="lg"
                    onClick={primaryAction.onClick}
                  >
                    {primaryAction.label}
                  </Button>
                )}
                {secondaryAction && (
                  <Button
                    variant={isPrimary ? 'ghost' : 'outline'}
                    size="lg"
                    onClick={secondaryAction.onClick}
                    className={isPrimary ? 'text-primary-foreground hover:text-primary-foreground' : ''}
                  >
                    {secondaryAction.label}
                  </Button>
                )}
              </div>
            )}
          </div>
        </Container>
      </section>
    );
  }
);

CTA.displayName = 'CTA';
