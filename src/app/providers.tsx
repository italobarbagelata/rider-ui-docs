'use client';

import { type ReactNode } from 'react';
import { RiderProvider } from '@rider-ui/rider-ui';
import { ThemeConfigProvider } from '@/contexts/ThemeContext';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <RiderProvider defaultTheme="system">
      <ThemeConfigProvider>{children}</ThemeConfigProvider>
    </RiderProvider>
  );
}
