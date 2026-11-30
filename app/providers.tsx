// The Farm School — providers. The site is a single design system with one
// global interaction layer: the campus visit modal.
'use client';

import { ReactNode } from 'react';
import { VisitProvider } from '@/components/layout/VisitModal';

export function Providers({ children }: { children: ReactNode }) {
  return <VisitProvider>{children}</VisitProvider>;
}
