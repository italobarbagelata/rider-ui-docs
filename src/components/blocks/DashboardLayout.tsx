'use client';

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@rider-ui/rider-ui';

// ============================================
// DashboardLayout Types
// ============================================

export interface DashboardLayoutProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Sidebar content
   */
  sidebar?: ReactNode;
  /**
   * Navbar content
   */
  navbar?: ReactNode;
  /**
   * Hide sidebar
   */
  hideSidebar?: boolean;
  /**
   * Hide navbar
   */
  hideNavbar?: boolean;
  /**
   * Sidebar width
   */
  sidebarWidth?: string;
}

/**
 * DashboardLayout Block
 *
 * Pre-built dashboard layout with sidebar and navbar slots.
 *
 * @example
 * ```tsx
 * <DashboardLayout
 *   sidebar={<MySidebar />}
 *   navbar={<MyNavbar />}
 * >
 *   <PageContent />
 * </DashboardLayout>
 * ```
 */
export const DashboardLayout = forwardRef<HTMLDivElement, DashboardLayoutProps>(
  (
    {
      className,
      sidebar,
      navbar,
      hideSidebar,
      hideNavbar,
      sidebarWidth = 'w-64',
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn('flex h-screen bg-background', className)}
        {...props}
      >
        {/* Sidebar */}
        {!hideSidebar && sidebar && (
          <aside className={cn('shrink-0 border-r bg-background', sidebarWidth)}>
            {sidebar}
          </aside>
        )}

        {/* Main content */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Navbar */}
          {!hideNavbar && navbar && (
            <header className="shrink-0 border-b bg-background px-6 py-4">
              {navbar}
            </header>
          )}

          {/* Page content */}
          <main className="flex-1 overflow-auto p-6 md:p-8">
            {children}
          </main>
        </div>
      </div>
    );
  }
);

DashboardLayout.displayName = 'DashboardLayout';

// ============================================
// PageHeader Component
// ============================================

export interface PageHeaderProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Page title
   */
  title: string;
  /**
   * Page description
   */
  description?: string;
  /**
   * Action buttons
   */
  actions?: ReactNode;
}

export const PageHeader = forwardRef<HTMLDivElement, PageHeaderProps>(
  ({ className, title, description, actions, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('flex items-start justify-between mb-8', className)}
        {...props}
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          {description && (
            <p className="text-muted-foreground mt-1">{description}</p>
          )}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    );
  }
);

PageHeader.displayName = 'PageHeader';
