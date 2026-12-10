// The Farm School — retired route: /farm-diaries now lives at /campus.
import type { Metadata } from 'next';
import { Redirect } from '@/components/layout/Redirect';

export const metadata: Metadata = {
  title: 'Campus & Farm Life',
  alternates: { canonical: 'https://thefarmschool.co.in/campus' },
};

export default function Page() {
  return <Redirect to="/campus" label="Campus & Farm Life" />;
}
