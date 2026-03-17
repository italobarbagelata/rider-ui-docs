'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface AffixProps {
  children: ReactNode;
  offset?: number;
}

export default function Affix({ children, offset = 0 }: AffixProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        setIsSticky(rect.top <= offset);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [offset]);

  return (
    <div
      ref={ref}
      className={isSticky ? 'sticky' : ''}
      style={{ top: isSticky ? offset : undefined }}
    >
      {children}
    </div>
  );
}
