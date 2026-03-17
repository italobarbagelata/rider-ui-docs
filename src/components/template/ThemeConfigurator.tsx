'use client';

import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme, Button, Switch } from '@rider-ui/rider-ui';
import { useThemeConfig, type LayoutType, type ColorTheme } from '@/contexts/ThemeContext';

// ============================================
// Color Themes
// ============================================

const colorThemes: { name: string; value: ColorTheme; color: string }[] = [
  { name: 'Purple', value: 'purple', color: '#8b5cf6' },
  { name: 'Blue', value: 'blue', color: '#3b82f6' },
  { name: 'Green', value: 'green', color: '#22c55e' },
  { name: 'Orange', value: 'orange', color: '#f97316' },
  { name: 'Rose', value: 'rose', color: '#e11d48' },
  { name: 'Teal', value: 'teal', color: '#14b8a6' },
  { name: 'Amber', value: 'amber', color: '#f59e0b' },
  { name: 'Indigo', value: 'indigo', color: '#6366f1' },
];

// ============================================
// Layout Icons (SVG)
// ============================================

const LayoutIcon = ({ type, active }: { type: LayoutType; active: boolean }) => {
  const baseClass = `w-full h-full ${active ? 'text-primary' : 'text-muted-foreground'}`;

  const layouts: Record<LayoutType, ReactNode> = {
    collapsible: (
      <svg viewBox="0 0 100 70" className={baseClass}>
        <rect x="2" y="2" width="20" height="66" rx="2" fill="currentColor" opacity="0.3" />
        <rect x="26" y="2" width="72" height="10" rx="2" fill="currentColor" opacity="0.2" />
        <rect x="26" y="16" width="72" height="52" rx="2" fill="currentColor" opacity="0.1" />
      </svg>
    ),
    stacked: (
      <svg viewBox="0 0 100 70" className={baseClass}>
        <rect x="2" y="2" width="12" height="66" rx="2" fill="currentColor" opacity="0.3" />
        <rect x="18" y="2" width="20" height="66" rx="2" fill="currentColor" opacity="0.2" />
        <rect x="42" y="2" width="56" height="66" rx="2" fill="currentColor" opacity="0.1" />
      </svg>
    ),
    topbar: (
      <svg viewBox="0 0 100 70" className={baseClass}>
        <rect x="2" y="2" width="96" height="12" rx="2" fill="currentColor" opacity="0.3" />
        <rect x="2" y="18" width="96" height="50" rx="2" fill="currentColor" opacity="0.1" />
      </svg>
    ),
    frameless: (
      <svg viewBox="0 0 100 70" className={baseClass}>
        <rect x="6" y="6" width="18" height="58" rx="2" fill="currentColor" opacity="0.3" />
        <rect x="28" y="6" width="66" height="58" rx="2" fill="currentColor" opacity="0.1" />
      </svg>
    ),
    overlay: (
      <svg viewBox="0 0 100 70" className={baseClass}>
        <rect x="2" y="2" width="96" height="66" rx="2" fill="currentColor" opacity="0.1" />
        <rect x="2" y="2" width="22" height="66" rx="2" fill="currentColor" opacity="0.4" />
      </svg>
    ),
    blank: (
      <svg viewBox="0 0 100 70" className={baseClass}>
        <rect x="2" y="2" width="96" height="66" rx="2" fill="currentColor" opacity="0.1" />
      </svg>
    ),
  };

  return layouts[type];
};

const layoutOptions: { value: LayoutType; label: string }[] = [
  { value: 'collapsible', label: 'Collapsible' },
  { value: 'stacked', label: 'Stacked' },
  { value: 'topbar', label: 'Top bar' },
  { value: 'frameless', label: 'Frameless' },
  { value: 'overlay', label: 'Overlay' },
  { value: 'blank', label: 'Blank' },
];

// ============================================
// Component
// ============================================

interface ThemeConfiguratorProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ThemeConfigurator({ isOpen, onClose }: ThemeConfiguratorProps) {
  const { theme, setTheme } = useTheme();
  const {
    colorTheme, setColorTheme,
    layout, setLayout,
    direction, setDirection,
    getConfig
  } = useThemeConfig();
  const [copied, setCopied] = useState(false);

  const handleCopyConfig = () => {
    const config = {
      mode: theme || 'system',
      ...getConfig(),
    };

    navigator.clipboard.writeText(JSON.stringify(config, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-[60]"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 h-screen w-80 bg-background border-l border-border z-[60] overflow-y-auto"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-lg font-semibold">Theme Config</h2>
                <Button variant="ghost" size="icon-sm" onClick={onClose}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </Button>
              </div>

              <div className="space-y-8">
                {/* Dark Mode */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Dark Mode</h3>
                    <p className="text-sm text-muted-foreground">Switch theme to dark mode</p>
                  </div>
                  <Switch
                    checked={theme === 'dark'}
                    onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                  />
                </div>

                {/* Direction */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Direction</h3>
                    <p className="text-sm text-muted-foreground">Select a direction</p>
                  </div>
                  <div className="flex gap-1 bg-muted rounded-lg p-1">
                    <button
                      className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                        direction === 'ltr' ? 'bg-background shadow-sm' : 'text-muted-foreground'
                      }`}
                      onClick={() => setDirection('ltr')}
                    >
                      LTR
                    </button>
                    <button
                      className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                        direction === 'rtl' ? 'bg-background shadow-sm' : 'text-muted-foreground'
                      }`}
                      onClick={() => setDirection('rtl')}
                    >
                      RTL
                    </button>
                  </div>
                </div>

                {/* Theme Colors */}
                <div>
                  <h3 className="font-medium mb-3">Theme</h3>
                  <div className="flex flex-wrap gap-2">
                    {colorThemes.map((t) => (
                      <button
                        key={t.value}
                        className={`w-8 h-8 rounded-full transition-transform hover:scale-110 flex items-center justify-center ${
                          colorTheme === t.value ? 'ring-2 ring-offset-2 ring-offset-background ring-primary' : ''
                        }`}
                        style={{ backgroundColor: t.color }}
                        onClick={() => setColorTheme(t.value)}
                        title={t.name}
                      >
                        {colorTheme === t.value && (
                          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Layout */}
                <div>
                  <h3 className="font-medium mb-3">Layout</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {layoutOptions.map((l) => (
                      <button
                        key={l.value}
                        className="text-center"
                        onClick={() => setLayout(l.value)}
                      >
                        <div
                          className={`aspect-[100/70] rounded-lg border-2 p-2 transition-colors ${
                            layout === l.value
                              ? 'border-primary bg-primary/5'
                              : 'border-border hover:border-muted-foreground'
                          }`}
                        >
                          <LayoutIcon type={l.value} active={layout === l.value} />
                        </div>
                        <span className={`text-xs mt-1.5 block ${
                          layout === l.value ? 'font-medium text-primary' : 'text-muted-foreground'
                        }`}>
                          {l.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Copy Config Button */}
                <Button
                  variant="primary"
                  fullWidth
                  onClick={handleCopyConfig}
                  className="mt-4"
                >
                  {copied ? (
                    <>
                      <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy config
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ============================================
// Floating Config Button
// ============================================

export function ThemeConfigButton({ onClick }: { onClick: () => void }) {
  return (
    <Button
      variant="primary"
      size="icon"
      className="fixed bottom-6 right-6 w-12 h-12 rounded-full shadow-lg z-50"
      onClick={onClick}
    >
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    </Button>
  );
}
