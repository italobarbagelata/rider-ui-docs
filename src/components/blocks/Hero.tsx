'use client';

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn, Button, Container } from '@rider-ui/rider-ui';

// ============================================
// Hero Types
// ============================================

export interface HeroProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Size variant */
  size?: 'sm' | 'md' | 'lg' | 'full';
  /** Text alignment */
  align?: 'left' | 'center' | 'right';
  /** Badge/label above title */
  badge?: ReactNode;
  /** Main title */
  title: ReactNode;
  /** Subtitle/description */
  subtitle?: ReactNode;
  /** Primary CTA button */
  primaryAction?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  /** Secondary CTA button */
  secondaryAction?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  /** Additional content below buttons */
  footer?: ReactNode;
  /** Background element */
  background?: ReactNode;
  /** Image/illustration */
  image?: ReactNode;
  /** Container size */
  containerSize?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

const sizeClasses = {
  sm: 'py-16 md:py-20',
  md: 'py-20 md:py-28',
  lg: 'py-28 md:py-36',
  full: 'min-h-screen flex items-center',
};

const alignClasses = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

/**
 * Hero Block
 *
 * Landing page hero section.
 *
 * @example
 * ```tsx
 * <Hero
 *   badge={<Badge>New</Badge>}
 *   title="Build amazing products faster"
 *   subtitle="The modern component library for React applications"
 *   primaryAction={{ label: 'Get Started', href: '/docs' }}
 *   secondaryAction={{ label: 'Learn More', href: '/about' }}
 *   size="lg"
 * />
 * ```
 */
export const Hero = forwardRef<HTMLDivElement, HeroProps>(
  (
    {
      className,
      size = 'md',
      align = 'center',
      badge,
      title,
      subtitle,
      primaryAction,
      secondaryAction,
      footer,
      background,
      image,
      containerSize = 'lg',
      ...props
    },
    ref
  ) => {
    const hasImage = !!image;
    const contentAlign = align === 'center' ? 'items-center' : align === 'right' ? 'items-end' : 'items-start';

    return (
      <section
        ref={ref}
        className={cn(
          'relative overflow-hidden',
          sizeClasses[size],
          alignClasses[align],
          className
        )}
        {...props}
      >
        {background && (
          <div className="absolute inset-0 -z-10">{background}</div>
        )}

        <Container size={containerSize}>
          <div
            className={cn(
              'grid gap-8',
              hasImage ? 'lg:grid-cols-2 lg:gap-12 items-center' : ''
            )}
          >
            <div className={cn('flex flex-col gap-6', contentAlign)}>
              {badge && <div>{badge}</div>}

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                {title}
              </h1>

              {subtitle && (
                <p className="text-lg text-muted-foreground md:text-xl max-w-2xl">
                  {subtitle}
                </p>
              )}

              {(primaryAction || secondaryAction) && (
                <div className={cn(
                  'flex gap-4 flex-wrap',
                  align === 'center' && 'justify-center'
                )}>
                  {primaryAction && (
                    <Button
                      size="lg"
                      onClick={primaryAction.onClick}
                    >
                      {primaryAction.label}
                    </Button>
                  )}
                  {secondaryAction && (
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={secondaryAction.onClick}
                    >
                      {secondaryAction.label}
                    </Button>
                  )}
                </div>
              )}

              {footer && <div className="mt-4">{footer}</div>}
            </div>

            {image && (
              <div className="flex justify-center lg:justify-end">
                {image}
              </div>
            )}
          </div>
        </Container>
      </section>
    );
  }
);

Hero.displayName = 'Hero';
