// The Farm School - Privacy Policy
import type { Metadata } from 'next';
import { PolicyLayout } from '@/components/shared/PolicyLayout';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How The Farm School collects, uses and protects information submitted through enquiries, registrations and forms.',
  alternates: { canonical: 'https://thefarmschool.co.in/privacy' },
};

const SECTIONS = [
  {
    heading: 'What we collect',
    paragraphs: [
      'When you send an enquiry or register for a programme we collect the details you choose to share: name, city, phone number, email address, participation category, group size, children’s ages, preferred dates and any requirements you note in your message.',
      'This website does not use advertising cookies or sell data to third parties. Anonymous, privacy-respecting analytics may be used to understand which pages are useful.',
    ],
  },
  {
    heading: 'How we use it',
    paragraphs: [
      'To reply to your enquiry, curate a proposal, confirm bookings, share directions and pre-visit instructions, and to send updates about a programme you have registered for.',
      'We do not use your details for marketing you have not asked for. You can ask us to remove your information at any time by WhatsApp or email.',
    ],
  },
  {
    heading: 'Where it goes',
    paragraphs: [
      'Enquiry forms on this site open WhatsApp with your message; the content is then handled under WhatsApp’s own terms. Registrations may be completed through Google Forms, which is governed by Google’s privacy policy.',
      'We retain enquiry records only as long as needed to deliver the programme and meet basic record-keeping requirements.',
    ],
  },
  {
    heading: 'Children’s information',
    paragraphs: [
      'Details about children are collected from a parent, guardian or school, and only for the purpose of running the programme safely: age suitability, supervision ratios and dietary or medical needs.',
      'Photographs and video of identifiable children are used only where a signed media consent record exists, and are removed on request.',
    ],
  },
  {
    heading: 'Contact',
    paragraphs: [
      'For any privacy question, contact the team on WhatsApp at +91 8979349520 or through the Contact & Visit page.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      intro="What we collect when you enquire or register, why we need it, and how to have it removed."
      slug="/privacy"
      updated="28 November 2026"
      sections={SECTIONS}
    />
  );
}
