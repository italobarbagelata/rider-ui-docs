'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

// ============================================
// Types
// ============================================

export type LayoutType = 'collapsible' | 'stacked' | 'topbar' | 'frameless' | 'overlay' | 'blank';
export type ColorTheme = 'purple' | 'blue' | 'green' | 'orange' | 'rose' | 'teal' | 'amber' | 'indigo';
export type Direction = 'ltr' | 'rtl';

interface ThemeConfig {
  colorTheme: ColorTheme;
  layout: LayoutType;
  direction: Direction;
  sidebarCollapsed: boolean;
}

interface ThemeContextValue extends ThemeConfig {
  setColorTheme: (theme: ColorTheme) => void;
  setLayout: (layout: LayoutType) => void;
  setDirection: (dir: Direction) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  getConfig: () => ThemeConfig;
}

// ============================================
// Context
// ============================================

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = 'rider-ui-theme-config';

const defaultConfig: ThemeConfig = {
  colorTheme: 'purple',
  layout: 'collapsible',
  direction: 'ltr',
  sidebarCollapsed: false,
};

// ============================================
// Provider
// ============================================

export function ThemeConfigProvider({ children }: { children: ReactNode }) {
  const [colorTheme, setColorThemeState] = useState<ColorTheme>(defaultConfig.colorTheme);
  const [layout, setLayoutState] = useState<LayoutType>(defaultConfig.layout);
  const [direction, setDirectionState] = useState<Direction>(defaultConfig.direction);
  const [sidebarCollapsed, setSidebarCollapsedState] = useState(defaultConfig.sidebarCollapsed);
  const [mounted, setMounted] = useState(false);

  // Load config from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const config = JSON.parse(stored) as Partial<ThemeConfig>;
        if (config.colorTheme) setColorThemeState(config.colorTheme);
        if (config.layout) setLayoutState(config.layout);
        if (config.direction) setDirectionState(config.direction);
        if (config.sidebarCollapsed !== undefined) setSidebarCollapsedState(config.sidebarCollapsed);
      } catch (e) {
        console.error('Failed to parse theme config', e);
      }
    }
    setMounted(true);
  }, []);

  // Apply color theme to document
  useEffect(() => {
    if (mounted) {
      document.documentElement.setAttribute('data-color-theme', colorTheme);
    }
  }, [colorTheme, mounted]);

  // Apply direction to document
  useEffect(() => {
    if (mounted) {
      document.documentElement.dir = direction;
    }
  }, [direction, mounted]);

  // Save to localStorage
  useEffect(() => {
    if (mounted) {
      const config: ThemeConfig = { colorTheme, layout, direction, sidebarCollapsed };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    }
  }, [colorTheme, layout, direction, sidebarCollapsed, mounted]);

  const setColorTheme = (theme: ColorTheme) => setColorThemeState(theme);
  const setLayout = (l: LayoutType) => setLayoutState(l);
  const setDirection = (dir: Direction) => setDirectionState(dir);
  const setSidebarCollapsed = (collapsed: boolean) => setSidebarCollapsedState(collapsed);

  const getConfig = (): ThemeConfig => ({
    colorTheme,
    layout,
    direction,
    sidebarCollapsed,
  });

  return (
    <ThemeContext.Provider
      value={{
        colorTheme,
        layout,
        direction,
        sidebarCollapsed,
        setColorTheme,
        setLayout,
        setDirection,
        setSidebarCollapsed,
        getConfig,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

// ============================================
// Hook
// ============================================

export function useThemeConfig() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeConfig must be used within ThemeConfigProvider');
  }
  return context;
}
