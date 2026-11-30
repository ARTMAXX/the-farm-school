// Opens the global campus visit modal from anywhere, including server pages.
'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useVisit } from '@/components/layout/VisitModal';

type Variant = 'primary' | 'secondary' | 'ochre' | 'invert';
type Size = 'sm' | 'md' | 'lg';

const variantClass: Record<Variant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ochre: 'btn-ochre',
  invert: 'btn-invert',
};

const sizeClass: Record<Size, string> = {
  sm: 'btn-sm',
  md: '',
  lg: 'btn-lg',
};

export function VisitButton({
  children,
  variant = 'primary',
  size = 'md',
  topic,
  className,
}: {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  topic?: string;
  className?: string;
}) {
  const { open } = useVisit();
  return (
    <button
      type="button"
      className={cn('btn', variantClass[variant], sizeClass[size], className)}
      onClick={() => open(topic)}
    >
      {children}
    </button>
  );
}
