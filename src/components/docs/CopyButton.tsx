'use client';

import { useState, useCallback } from 'react';
import { Button } from '@rider-ui/rider-ui';
import { FiCopy, FiCheck } from 'react-icons/fi';

interface CopyButtonProps {
  code: string;
  className?: string;
  tooltip?: string;
}

export default function CopyButton({
  code,
  className = '',
  tooltip = 'Copy code',
}: CopyButtonProps) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);

      // Revert icon after 2 seconds
      const timer = setTimeout(() => {
        setIsCopied(false);
      }, 2000);

      return () => clearTimeout(timer);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  }, [code]);

  return (
    <Button
      size="icon"
      variant="ghost"
      onClick={handleCopy}
      className={className}
      title={tooltip}
      aria-label={tooltip}
    >
      {isCopied ? (
        <FiCheck className="w-4 h-4" />
      ) : (
        <FiCopy className="w-4 h-4" />
      )}
    </Button>
  );
}
