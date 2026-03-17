'use client';

import { useState, useEffect, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { mainNav } from '@/configs/navigation.config';

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  return isMobile;
}

// Icons for each section
const icons: Record<string, ReactNode> = {
  Dashboards: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
    </svg>
  ),
  Concepts: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
    </svg>
  ),
  'UI Components': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
  ),
  Blocks: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
    </svg>
  ),
  Authentication: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  ),
  Others: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
    </svg>
  ),
  Guide: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
};

interface StackedSideProps {
  children: React.ReactNode;
}

export default function StackedSide({ children }: StackedSideProps) {
  const [activeGroup, setActiveGroup] = useState<string | null>('Dashboards');
  const pathname = usePathname();
  const isMobile = useIsMobile();

  const activeGroupData = mainNav.find(g => g.groupTitle === activeGroup);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mini Sidebar */}
      <div className="hidden md:flex flex-col w-20 bg-card border-r border-border fixed left-0 top-0 h-screen z-50">
        {/* Logo */}
        <div className="h-16 flex items-center justify-center border-b border-border">
          <Link href="/">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">
              R
            </div>
          </Link>
        </div>

        {/* Group Icons */}
        <nav className="flex-1 py-4 flex flex-col items-center gap-2">
          {mainNav.map((group) => (
            <button
              key={group.groupTitle}
              onClick={() => setActiveGroup(activeGroup === group.groupTitle ? null : group.groupTitle)}
              className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
                activeGroup === group.groupTitle
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
              title={group.groupTitle}
            >
              {icons[group.groupTitle] || (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Secondary Sidebar */}
      <AnimatePresence>
        {activeGroup && !isMobile && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 240, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="hidden md:block fixed left-20 top-0 h-screen bg-background border-r border-border z-40 overflow-hidden"
          >
            <div className="p-4 w-60">
              <h2 className="font-semibold text-lg mb-4">{activeGroup}</h2>
              <nav className="space-y-1">
                {activeGroupData?.items?.map((item) => (
                  <Link
                    key={item.key}
                    href={item.path}
                    className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                      pathname.startsWith(item.path)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    {item.title}
                  </Link>
                ))}
                {activeGroupData?.subgroups?.map((subgroup) => (
                  <div key={subgroup.title} className="mt-4">
                    <div className="px-3 py-1 text-xs font-semibold text-muted-foreground uppercase">
                      {subgroup.title}
                    </div>
                    {subgroup.items.map((item) => (
                      <Link
                        key={item.key}
                        href={item.path}
                        className={`block px-3 py-1.5 rounded-md text-sm transition-colors ${
                          pathname === item.path
                            ? 'bg-primary text-primary-foreground'
                            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                        }`}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <motion.main
        initial={false}
        animate={{ marginLeft: isMobile ? 0 : (activeGroup ? 320 : 80) }}
        transition={{ duration: 0.2 }}
        className="flex-1 min-h-screen"
      >
        <div className="p-4 md:p-6">
          {children}
        </div>
      </motion.main>
    </div>
  );
}
