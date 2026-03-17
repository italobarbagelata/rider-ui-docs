'use client';

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn, Container } from '@rider-ui/rider-ui';

// ============================================
// Footer Types
// ============================================

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  /**
   * Logo element
   */
  logo?: ReactNode;
  /**
   * Company description
   */
  description?: string;
  /**
   * Footer link sections
   */
  sections?: FooterSection[];
  /**
   * Social links
   */
  socialLinks?: Array<{
    icon: ReactNode;
    href: string;
    label: string;
  }>;
  /**
   * Copyright text
   */
  copyright?: string;
  /**
   * Bottom links (privacy, terms, etc.)
   */
  bottomLinks?: FooterLink[];
}

/**
 * Footer Block
 *
 * Site footer with links and branding.
 *
 * @example
 * ```tsx
 * <Footer
 *   logo={<Logo />}
 *   description="Building the future of web development"
 *   sections={[
 *     {
 *       title: 'Product',
 *       links: [{ label: 'Features', href: '/features' }]
 *     }
 *   ]}
 *   socialLinks={[
 *     { icon: <Twitter />, href: 'https://twitter.com', label: 'Twitter' }
 *   ]}
 *   copyright="© 2024 Company. All rights reserved."
 * />
 * ```
 */
export const Footer = forwardRef<HTMLElement, FooterProps>(
  (
    {
      className,
      logo,
      description,
      sections,
      socialLinks,
      copyright,
      bottomLinks,
      ...props
    },
    ref
  ) => {
    return (
      <footer
        ref={ref}
        className={cn('border-t bg-background', className)}
        {...props}
      >
        <Container>
          <div className="py-12 md:py-16">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {/* Brand section */}
              <div className="lg:col-span-1">
                {logo && <div className="mb-4">{logo}</div>}
                {description && (
                  <p className="text-sm text-muted-foreground max-w-xs">
                    {description}
                  </p>
                )}
                {socialLinks && socialLinks.length > 0 && (
                  <div className="flex gap-4 mt-6">
                    {socialLinks.map((link, index) => (
                      <a
                        key={index}
                        href={link.href}
                        aria-label={link.label}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.icon}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Link sections */}
              {sections?.map((section, index) => (
                <div key={index}>
                  <h3 className="font-semibold mb-4">{section.title}</h3>
                  <ul className="space-y-3">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <a
                          href={link.href}
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          {(copyright || bottomLinks) && (
            <div className="border-t py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              {copyright && (
                <p className="text-sm text-muted-foreground">{copyright}</p>
              )}
              {bottomLinks && bottomLinks.length > 0 && (
                <div className="flex gap-6">
                  {bottomLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </Container>
      </footer>
    );
  }
);

Footer.displayName = 'Footer';
