// The Farm School — old diary URL now points to Stories.
import type { Metadata } from 'next';
import { Redirect } from '@/components/layout/Redirect';

export const metadata: Metadata = {
  title: 'Stories from the Farm',
  alternates: { canonical: 'https://thefarmschool.co.in/stories' },
};

export default function Page() {
  return <Redirect to="/stories" label="Stories from the Farm" />;
}
