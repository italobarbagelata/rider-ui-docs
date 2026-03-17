'use client';

import {
  forwardRef,
  createContext,
  useContext,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cn } from '@rider-ui/rider-ui';

// ============================================
// Context
// ============================================

interface SidebarContextValue {
  collapsed: boolean;
  activeItem?: string;
}

const SidebarContext = createContext<SidebarContextValue>({
  collapsed: false,
});

// ============================================
// Types
// ============================================

export interface SidebarSection {
  title?: string;
  items: SidebarItemConfig[];
}

export interface SidebarItemConfig {
  id: string;
  label: string;
  icon?: ReactNode;
  href?: string;
  onClick?: () => void;
  badge?: ReactNode;
  disabled?: boolean;
}

export interface SidebarProps extends HTMLAttributes<HTMLDivElement> {
  sections?: SidebarSection[];
  activeItem?: string;
  header?: ReactNode;
  footer?: ReactNode;
  collapsed?: boolean;
}

/**
 * Sidebar Component
 *
 * Vertical navigation sidebar.
 *
 * @example
 * ```tsx
 * <Sidebar
 *   sections={[
 *     {
 *       items: [
 *         { id: 'home', label: 'Home', icon: <HomeIcon />, href: '/' },
 *       ]
 *     }
 *   ]}
 *   activeItem="home"
 * />
 * ```
 */
export const Sidebar = forwardRef<HTMLDivElement, SidebarProps>(
  (
    {
      className,
      collapsed = false,
      sections,
      activeItem,
      header,
      footer,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <SidebarContext.Provider value={{ collapsed, activeItem }}>
        <div
          ref={ref}
          className={cn(
            'flex flex-col h-full bg-card border-r transition-all duration-300',
            collapsed ? 'w-16' : 'w-64',
            className
          )}
          {...props}
        >
          {header && <div className="p-4 border-b shrink-0">{header}</div>}

          <div className="flex-1 overflow-y-auto py-4">
            {sections?.map((section, idx) => (
              <SidebarSectionComponent key={idx} section={section} />
            ))}
            {children}
          </div>

          {footer && <div className="p-4 border-t shrink-0">{footer}</div>}
        </div>
      </SidebarContext.Provider>
    );
  }
);

Sidebar.displayName = 'Sidebar';

// ============================================
// SidebarSection
// ============================================

function SidebarSectionComponent({ section }: { section: SidebarSection }) {
  const { collapsed } = useContext(SidebarContext);

  return (
    <div className="px-3 mb-4">
      {section.title && !collapsed && (
        <h3 className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          {section.title}
        </h3>
      )}
      <div className="space-y-1">
        {section.items.map((item) => (
          <SidebarItem key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}

// ============================================
// SidebarItem
// ============================================

export interface SidebarItemProps extends SidebarItemConfig {}

export const SidebarItem = forwardRef<HTMLAnchorElement, SidebarItemProps>(
  ({ id, label, icon, href, onClick, badge, disabled }, ref) => {
    const { collapsed, activeItem } = useContext(SidebarContext);
    const isActive = activeItem === id;

    const content = (
      <>
        {icon && <span className={cn('shrink-0', collapsed ? 'mx-auto' : '')}>{icon}</span>}
        {!collapsed && (
          <>
            <span className="flex-1 truncate">{label}</span>
            {badge}
          </>
        )}
      </>
    );

    const itemClassName = cn(
      'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
      'hover:bg-accent hover:text-accent-foreground',
      isActive && 'bg-accent text-accent-foreground',
      disabled && 'opacity-50 pointer-events-none',
      collapsed && 'justify-center'
    );

    if (href) {
      return (
        <a ref={ref} href={href} className={itemClassName} aria-current={isActive ? 'page' : undefined}>
          {content}
        </a>
      );
    }

    return (
      <button type="button" onClick={onClick} className={itemClassName} disabled={disabled}>
        {content}
      </button>
    );
  }
);

SidebarItem.displayName = 'SidebarItem';

// ============================================
// SidebarGroup
// ============================================

export interface SidebarGroupProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
}

export const SidebarGroup = forwardRef<HTMLDivElement, SidebarGroupProps>(
  ({ className, title, children, ...props }, ref) => {
    const { collapsed } = useContext(SidebarContext);

    return (
      <div ref={ref} className={cn('px-3 mb-4', className)} {...props}>
        {title && !collapsed && (
          <h3 className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            {title}
          </h3>
        )}
        <div className="space-y-1">{children}</div>
      </div>
    );
  }
);

SidebarGroup.displayName = 'SidebarGroup';
