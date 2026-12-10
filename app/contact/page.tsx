// The Farm School — retired route: /contact now lives at /admissions.
import type { Metadata } from 'next';
import { Redirect } from '@/components/layout/Redirect';

export const metadata: Metadata = {
  title: 'Admissions & Contact',
  alternates: { canonical: 'https://thefarmschool.co.in/admissions' },
};

export default function Page() {
  return <Redirect to="/admissions" label="Admissions & Contact" />;
}
