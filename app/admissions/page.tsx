import type { Metadata } from 'next';
import { Redirect } from '@/components/layout/Redirect';

export const metadata: Metadata = {
  title: 'Enquiries & Booking',
  alternates: { canonical: 'https://thefarmschool.co.in/contact' },
};

export default function AdmissionsPage() {
  return <Redirect to="/contact" label="Enquiries & Booking" />;
}
