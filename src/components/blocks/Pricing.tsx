'use client';

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import {
  cn,
  Container,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
  Badge,
} from '@rider-ui/rider-ui';

// ============================================
// Pricing Types
// ============================================

export interface PricingPlan {
  name: string;
  description?: string;
  price: string | number;
  priceUnit?: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
  buttonText?: string;
  buttonVariant?: 'primary' | 'outline' | 'secondary';
  onSelect?: () => void;
  href?: string;
}

export interface PricingProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Section title
   */
  title?: string;
  /**
   * Section subtitle
   */
  subtitle?: string;
  /**
   * Pricing plans
   */
  plans: PricingPlan[];
  /**
   * Billing period toggle
   */
  billingToggle?: ReactNode;
}

// ============================================
// Pricing Component
// ============================================

/**
 * Pricing Block
 *
 * Pricing table section.
 *
 * @example
 * ```tsx
 * <Pricing
 *   title="Simple pricing"
 *   subtitle="Choose the plan that's right for you"
 *   plans={[
 *     { name: 'Free', price: 0, features: ['5 projects', 'Basic support'] },
 *     { name: 'Pro', price: 29, features: ['Unlimited projects', 'Priority support'], highlighted: true },
 *   ]}
 * />
 * ```
 */
export const Pricing = forwardRef<HTMLDivElement, PricingProps>(
  ({ className, title, subtitle, plans, billingToggle, ...props }, ref) => {
    const gridCols = {
      1: 'max-w-lg mx-auto',
      2: 'md:grid-cols-2 max-w-3xl mx-auto',
      3: 'md:grid-cols-3 max-w-5xl mx-auto',
      4: 'md:grid-cols-2 lg:grid-cols-4',
    };

    const cols = Math.min(plans.length, 4) as 1 | 2 | 3 | 4;

    return (
      <section
        ref={ref}
        className={cn('py-16 md:py-24', className)}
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
              {billingToggle && <div className="mt-6">{billingToggle}</div>}
            </div>
          )}

          {/* Plans grid */}
          <div className={cn('grid gap-6', gridCols[cols])}>
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={cn(
                  'relative flex flex-col',
                  plan.highlighted && 'border-primary shadow-lg'
                )}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-0 right-0 flex justify-center">
                    <Badge variant="default">{plan.badge}</Badge>
                  </div>
                )}

                <CardHeader className={plan.badge ? 'pt-8' : ''}>
                  <CardTitle>{plan.name}</CardTitle>
                  {plan.description && (
                    <CardDescription>{plan.description}</CardDescription>
                  )}
                </CardHeader>

                <CardContent className="flex-1">
                  <div className="mb-6">
                    <span className="text-4xl font-bold">
                      {typeof plan.price === 'number' ? `$${plan.price}` : plan.price}
                    </span>
                    {plan.priceUnit && (
                      <span className="text-muted-foreground">/{plan.priceUnit}</span>
                    )}
                  </div>

                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2">
                        <svg
                          className="h-5 w-5 text-primary shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button
                    variant={plan.buttonVariant ?? (plan.highlighted ? 'primary' : 'outline')}
                    fullWidth
                    onClick={plan.onSelect}
                  >
                    {plan.buttonText ?? 'Get started'}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    );
  }
);

Pricing.displayName = 'Pricing';
