'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, Badge } from '@rider-ui/rider-ui';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: string;
  children?: NavItem[];
}

interface AppSideNavProps {
  items: NavItem[];
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

export default function AppSideNav({
  items,
  collapsed = false,
  onCollapsedChange,
  header,
  footer,
}: AppSideNavProps) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpanded = (href: string) => {
    setExpandedItems((prev) =>
      prev.includes(href)
        ? prev.filter((item) => item !== href)
        : [...prev, href]
    );
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  const renderNavItem = (item: NavItem, depth = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.href);
    const active = isActive(item.href);

    const content = (
      <div
        className={`
          flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all
          ${active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}
          ${depth > 0 ? 'ml-6' : ''}
        `}
        onClick={() => hasChildren && toggleExpanded(item.href)}
      >
        <span className="w-5 h-5 flex items-center justify-center shrink-0">
          {item.icon}
        </span>
        {!collapsed && (
          <>
            <span className="flex-1 text-sm font-medium truncate">{item.label}</span>
            {item.badge && (
              <Badge variant="secondary" className="text-xs">
                {item.badge}
              </Badge>
            )}
            {hasChildren && (
              <motion.svg
                animate={{ rotate: isExpanded ? 180 : 0 }}
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </motion.svg>
            )}
          </>
        )}
      </div>
    );

    const navItem = hasChildren ? (
      <div key={item.href} title={collapsed ? item.label : undefined}>
        {content}
        <AnimatePresence>
          {isExpanded && !collapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              {item.children?.map((child) => renderNavItem(child, depth + 1))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    ) : (
      <Link key={item.href} href={item.href} title={collapsed ? item.label : undefined}>
        {content}
      </Link>
    );

    return navItem;
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 64 : 256 }}
      transition={{ duration: 0.2 }}
      className="h-screen flex flex-col border-r border-border bg-background"
    >
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-border shrink-0">
        {header || (
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm shrink-0">
              R
            </div>
            {!collapsed && <span className="font-bold text-lg">Rider UI</span>}
          </Link>
        )}
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => onCollapsedChange?.(!collapsed)}
          className="shrink-0"
        >
          <motion.svg
            animate={{ rotate: collapsed ? 180 : 0 }}
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
          </motion.svg>
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {items.map((item) => renderNavItem(item))}
      </nav>

      {/* Footer */}
      {footer && (
        <div className="p-4 border-t border-border shrink-0">
          {footer}
        </div>
      )}
    </motion.aside>
  );
}
