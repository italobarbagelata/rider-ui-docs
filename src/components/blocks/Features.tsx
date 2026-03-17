'use client';

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn, Container, Card } from '@rider-ui/rider-ui';

// ============================================
// Features Types
// ============================================

export interface Feature {
  icon?: ReactNode;
  title: string;
  description: string;
}

export interface FeaturesProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Section title
   */
  title?: string;
  /**
   * Section subtitle
   */
  subtitle?: string;
  /**
   * Features list
   */
  features: Feature[];
  /**
   * Number of columns
   */
  columns?: 2 | 3 | 4;
  /**
   * Feature card variant
   */
  cardVariant?: 'default' | 'outline' | 'ghost';
  /**
   * Background variant
   */
  background?: 'default' | 'muted' | 'gradient';
}

const backgroundClasses = {
  default: 'bg-background',
  muted: 'bg-muted/50',
  gradient: 'bg-gradient-to-b from-background to-muted/30',
};

/**
 * Features Block
 *
 * Feature grid section for landing pages.
 *
 * @example
 * ```tsx
 * <Features
 *   title="Why Choose Us"
 *   subtitle="Everything you need to build amazing products"
 *   features={[
 *     { icon: <Zap />, title: 'Fast', description: 'Lightning fast performance' },
 *     { icon: <Shield />, title: 'Secure', description: 'Enterprise-grade security' },
 *   ]}
 *   columns={3}
 * />
 * ```
 */
export const Features = forwardRef<HTMLDivElement, FeaturesProps>(
  (
    {
      className,
      background = 'default',
      title,
      subtitle,
      features,
      columns = 3,
      cardVariant = 'ghost',
      ...props
    },
    ref
  ) => {
    const gridCols = {
      2: 'md:grid-cols-2',
      3: 'md:grid-cols-2 lg:grid-cols-3',
      4: 'md:grid-cols-2 lg:grid-cols-4',
    };

    return (
      <section
        ref={ref}
        className={cn('py-16 md:py-24', backgroundClasses[background], className)}
        {...props}
      >
        <Container>
          {/* Header */}
          {(title || subtitle) && (
            <div className="text-center max-w-2xl mx-auto mb-12">
              {title && (
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>
              )}
            </div>
          )}

          {/* Features grid */}
          <div className={cn('grid gap-6', gridCols[columns])}>
            {features.map((feature, index) => (
              <Card
                key={index}
                variant={cardVariant}
                className="p-6"
              >
                {feature.icon && (
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {feature.icon}
                  </div>
                )}
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    );
  }
);

Features.displayName = 'Features';
