// The Farm School - Media Consent
import type { Metadata } from 'next';
import { PolicyLayout } from '@/components/shared/PolicyLayout';

export const metadata: Metadata = {
  title: 'Media Consent',
  description: 'How The Farm School records, publishes and removes photographs and video of participants, especially children.',
  alternates: { canonical: 'https://thefarmschool.co.in/media-consent' },
};

const SECTIONS = [
  {
    heading: 'Consent before capture',
    paragraphs: [
      'Photographs and video are taken during programmes for documentation, education and communication. A media consent record is collected at registration from parents, guardians or the visiting institution before any identifiable image is used.',
      'Consent is optional. A family can participate fully while declining publication of their child’s image.',
    ],
  },
  {
    heading: 'How images are used',
    paragraphs: [
      'On this website, in Farm Diaries, on our official social accounts, in press or podcast materials, and in internal educational documentation.',
      'We do not licence images to stock libraries, advertisers or third parties, and we do not use images in a way that mocks, infantilises or objectifies participants or rural educators.',
    ],
  },
  {
    heading: 'Portraying people respectfully',
    paragraphs: [
      'Farmers, artisans and village educators are portrayed as skilled professionals and educators: never as entertainment, attractions or objects of sympathy. Where a person has asked not to be photographed, we do not publish their image.',
    ],
  },
  {
    heading: 'Withdrawal and corrections',
    paragraphs: [
      'You may withdraw consent at any time, for any reason, and we will remove the image from future use and from our own channels. Message us on WhatsApp with the name, date and programme.',
      'Requests are actioned within a reasonable period; material already published by third parties outside our control may need to be requested from them separately.',
    ],
  },
];

export default function MediaConsentPage() {
  return (
    <PolicyLayout
      title="Media Consent"
      intro="Photographs, film and consent (especially for children) and how to withdraw at any time."
      slug="/media-consent"
      updated="28 November 2026"
      sections={SECTIONS}
    />
  );
}
