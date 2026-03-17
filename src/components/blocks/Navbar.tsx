'use client';

import { forwardRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@rider-ui/rider-ui';

// ============================================
// Types
// ============================================

export interface NavbarProps extends HTMLAttributes<HTMLElement> {
  logo?: ReactNode;
  center?: ReactNode;
  actions?: ReactNode;
  mobileMenu?: ReactNode;
  variant?: 'default' | 'transparent' | 'filled' | 'blur';
  size?: 'sm' | 'md' | 'lg';
  sticky?: boolean;
}

// Hamburger Icon
const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

// Close Icon
const CloseIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

/**
 * Navbar Component
 *
 * Top navigation bar with mobile support.
 *
 * @example
 * ```tsx
 * <Navbar
 *   logo={<Logo />}
 *   center={<NavLinks />}
 *   actions={<Button>Sign In</Button>}
 *   mobileMenu={<MobileNavLinks />}
 *   sticky
 * />
 * ```
 */
export const Navbar = forwardRef<HTMLElement, NavbarProps>(
  ({ className, variant = 'default', size = 'md', sticky, logo, center, actions, mobileMenu, children, ...props }, ref) => {
    const [isOpen, setIsOpen] = useState(false);

    const variantClasses = {
      default: 'bg-background border-b',
      transparent: 'bg-transparent',
      filled: 'bg-primary text-primary-foreground',
      blur: 'bg-background/80 backdrop-blur-md border-b',
    };

    const sizeClasses = {
      sm: 'h-14',
      md: 'h-16',
      lg: 'h-20',
    };

    const hasMobileContent = center || mobileMenu;

    return (
      <>
        <nav
          ref={ref}
          className={cn(
            'flex items-center justify-between w-full px-4 md:px-6 lg:px-8',
            variantClasses[variant],
            sizeClasses[size],
            sticky && 'sticky top-0 z-40',
            className
          )}
          {...props}
        >
          {logo && <div className="flex items-center shrink-0">{logo}</div>}

          {/* Desktop center content */}
          {center && <div className="hidden md:flex items-center justify-center flex-1 px-4">{center}</div>}
          {!center && children && <div className="hidden md:flex flex-1 px-4">{children}</div>}

          {/* Desktop actions */}
          {actions && <div className="hidden md:flex items-center gap-2 shrink-0">{actions}</div>}

          {/* Mobile menu button */}
          {hasMobileContent && (
            <button
              type="button"
              className="md:hidden p-2 rounded-md hover:bg-accent"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          )}
        </nav>

        {/* Mobile menu panel */}
        {hasMobileContent && isOpen && (
          <div className={cn(
            'md:hidden border-b',
            variantClasses[variant],
            'px-4 py-4 space-y-4'
          )}>
            {/* Mobile navigation */}
            <div className="flex flex-col space-y-2">
              {mobileMenu || center}
            </div>

            {/* Mobile actions */}
            {actions && (
              <div className="pt-4 border-t flex flex-col gap-2">
                {actions}
              </div>
            )}
          </div>
        )}
      </>
    );
  }
);

Navbar.displayName = 'Navbar';

// ============================================
// NavbarLinks
// ============================================

export interface NavbarLinksProps extends HTMLAttributes<HTMLDivElement> {
  vertical?: boolean;
}

export const NavbarLinks = forwardRef<HTMLDivElement, NavbarLinksProps>(
  ({ className, vertical, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'flex gap-1',
          vertical ? 'flex-col' : 'items-center',
          className
        )}
        {...props}
      />
    );
  }
);

NavbarLinks.displayName = 'NavbarLinks';

// ============================================
// NavbarLink
// ============================================

export interface NavbarLinkProps extends HTMLAttributes<HTMLAnchorElement> {
  href: string;
  active?: boolean;
}

export const NavbarLink = forwardRef<HTMLAnchorElement, NavbarLinkProps>(
  ({ className, href, active, children, ...props }, ref) => {
    return (
      <a
        ref={ref}
        href={href}
        className={cn(
          'px-3 py-2 text-sm font-medium rounded-md transition-colors',
          'hover:bg-accent hover:text-accent-foreground',
          active && 'bg-accent text-accent-foreground',
          className
        )}
        {...props}
      >
        {children}
      </a>
    );
  }
);

NavbarLink.displayName = 'NavbarLink';

// ============================================
// NavbarBrand
// ============================================

export interface NavbarBrandProps extends HTMLAttributes<HTMLAnchorElement> {
  href?: string;
  icon?: ReactNode;
}

export const NavbarBrand = forwardRef<HTMLAnchorElement, NavbarBrandProps>(
  ({ className, href = '/', icon, children, ...props }, ref) => {
    return (
      <a ref={ref} href={href} className={cn('flex items-center gap-2 font-bold text-lg', className)} {...props}>
        {icon}
        {children}
      </a>
    );
  }
);

NavbarBrand.displayName = 'NavbarBrand';
