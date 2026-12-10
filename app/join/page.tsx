// The Farm School — legacy join route now points to the enquiry form.
import type { Metadata } from 'next';
import { Redirect } from '@/components/layout/Redirect';

export const metadata: Metadata = {
  title: 'Contact The Farm School',
  alternates: { canonical: 'https://thefarmschool.co.in/contact' },
};

export default function Page() {
  return <Redirect to="/contact" label="Contact The Farm School" />;
}
