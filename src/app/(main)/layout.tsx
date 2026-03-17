'use client';

import { useState } from 'react';
import { useThemeConfig, type LayoutType } from '@/contexts/ThemeContext';
import ThemeConfigurator, { ThemeConfigButton } from '@/components/template/ThemeConfigurator';
import {
  CollapsibleSide,
  StackedSide,
  TopBarClassic,
  FramelessSide,
  ContentOverlay,
  Blank,
} from '@/components/layouts';

// Layout wrapper component
function LayoutWrapper({ children, layout }: { children: React.ReactNode; layout: LayoutType }) {
  switch (layout) {
    case 'collapsible':
      return <CollapsibleSide>{children}</CollapsibleSide>;
    case 'stacked':
      return <StackedSide>{children}</StackedSide>;
    case 'topbar':
      return <TopBarClassic>{children}</TopBarClassic>;
    case 'frameless':
      return <FramelessSide>{children}</FramelessSide>;
    case 'overlay':
      return <ContentOverlay>{children}</ContentOverlay>;
    case 'blank':
      return <Blank>{children}</Blank>;
    default:
      return <CollapsibleSide>{children}</CollapsibleSide>;
  }
}

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [configOpen, setConfigOpen] = useState(false);
  const { layout } = useThemeConfig();

  return (
    <>
      <LayoutWrapper layout={layout}>
        {children}
      </LayoutWrapper>

      {/* Theme Configurator */}
      <ThemeConfigButton onClick={() => setConfigOpen(true)} />
      <ThemeConfigurator isOpen={configOpen} onClose={() => setConfigOpen(false)} />
    </>
  );
}
