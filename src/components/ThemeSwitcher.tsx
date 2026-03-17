'use client';

import { useEffect, useState } from 'react';
import { useTheme, Button } from '@rider-ui/rider-ui';
import { FiSun, FiMoon, FiMonitor } from 'react-icons/fi';

const colorThemes = [
  { name: 'Purple', value: 'purple', color: 'hsl(245 82% 67%)' },
  { name: 'Blue', value: 'blue', color: 'hsl(221 83% 53%)' },
  { name: 'Green', value: 'green', color: 'hsl(142 76% 36%)' },
  { name: 'Orange', value: 'orange', color: 'hsl(24 95% 53%)' },
  { name: 'Rose', value: 'rose', color: 'hsl(346 77% 50%)' },
];

export function ThemeSwitcher() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [colorTheme, setColorTheme] = useState('purple');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load saved color theme
    const saved = localStorage.getItem('rider-color-theme');
    if (saved) {
      setColorTheme(saved);
      document.documentElement.setAttribute('data-color-theme', saved);
    }
  }, []);

  const handleColorChange = (color: string) => {
    setColorTheme(color);
    localStorage.setItem('rider-color-theme', color);
    document.documentElement.setAttribute('data-color-theme', color);
  };

  const cycleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  if (!mounted) {
    return (
      <div className="flex items-center gap-2">
        <div className="h-9 w-9 rounded-md bg-muted animate-pulse" />
        <div className="h-9 w-9 rounded-md bg-muted animate-pulse" />
      </div>
    );
  }

  const ThemeIcon = resolvedTheme === 'dark' ? FiMoon : theme === 'system' ? FiMonitor : FiSun;

  return (
    <div className="flex items-center gap-2">
      {/* Color Theme Selector */}
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-input bg-background hover:bg-accent transition-colors"
          title="Change color theme"
        >
          <div
            className="h-4 w-4 rounded-full"
            style={{ backgroundColor: colorThemes.find(t => t.value === colorTheme)?.color }}
          />
        </button>

        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <div className="absolute right-0 top-full mt-2 z-50 w-36 rounded-lg border border-border bg-popover p-2 shadow-lg">
              <p className="px-2 py-1 text-xs font-medium text-muted-foreground mb-1">Color Theme</p>
              {colorThemes.map((t) => (
                <button
                  key={t.value}
                  onClick={() => {
                    handleColorChange(t.value);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent transition-colors ${
                    colorTheme === t.value ? 'bg-accent' : ''
                  }`}
                >
                  <div
                    className="h-4 w-4 rounded-full border border-border"
                    style={{ backgroundColor: t.color }}
                  />
                  {t.name}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Light/Dark Mode Toggle */}
      <Button
        variant="outline"
        size="icon"
        onClick={cycleTheme}
        title={`Current: ${theme} mode`}
      >
        <ThemeIcon className="h-4 w-4" />
      </Button>
    </div>
  );
}
