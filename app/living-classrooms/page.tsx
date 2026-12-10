// The Farm School — retired route: /living-classrooms now lives at /programs.
import type { Metadata } from 'next';
import { Redirect } from '@/components/layout/Redirect';

export const metadata: Metadata = {
  title: 'Programs & Curriculum',
  alternates: { canonical: 'https://thefarmschool.co.in/programs' },
};

export default function Page() {
  return <Redirect to="/programs" label="Programs & Curriculum" />;
}
