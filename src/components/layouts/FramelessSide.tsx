'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MainSideNav from '@/components/template/MainSideNav';
import Link from 'next/link';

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

const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

interface FramelessSideProps {
  children: React.ReactNode;
}

export default function FramelessSide({ children }: FramelessSideProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Desktop Sidebar - Frameless style */}
      <div className="hidden md:block">
        <div className="fixed left-0 top-0 h-screen p-4 z-50">
          <motion.div
            initial={false}
            animate={{ width: collapsed ? 64 : 256 }}
            className="h-full"
          >
            <MainSideNav collapsed={collapsed} onCollapsedChange={setCollapsed} />
          </motion.div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-gray-900 border-b border-gray-800 z-40 flex items-center px-4">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-md hover:bg-gray-800 text-white"
        >
          <MenuIcon />
        </button>
        <Link href="/" className="flex-1 flex justify-center items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
            R
          </div>
          <span className="font-bold text-white">Rider UI</span>
        </Link>
        <div className="w-10" />
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="md:hidden fixed inset-0 bg-black/70 z-50"
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="md:hidden fixed left-0 top-0 bottom-0 z-50 w-[280px]"
            >
              <div className="relative h-full">
                <MainSideNav collapsed={false} onCollapsedChange={() => {}} />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="absolute top-4 right-4 p-2 rounded-md hover:bg-muted z-10"
                >
                  <CloseIcon />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content - Rounded container */}
      <motion.main
        initial={false}
        animate={{ marginLeft: isMobile ? 0 : (collapsed ? 96 : 288) }}
        transition={{ duration: 0.2 }}
        className="min-h-screen p-4 md:pr-4 pt-20 md:pt-4"
      >
        <div className="bg-background rounded-2xl min-h-[calc(100vh-2rem)] p-6">
          {children}
        </div>
      </motion.main>
    </div>
  );
}
