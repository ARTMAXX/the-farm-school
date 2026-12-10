// The Farm School — retired route: /our-people now lives at /about.
import type { Metadata } from 'next';
import { Redirect } from '@/components/layout/Redirect';

export const metadata: Metadata = {
  title: 'Our Philosophy',
  alternates: { canonical: 'https://thefarmschool.co.in/about' },
};

export default function Page() {
  return <Redirect to="/about" label="Our Philosophy" />;
}
