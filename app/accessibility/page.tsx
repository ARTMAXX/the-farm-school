// The Farm School - Accessibility
import type { Metadata } from 'next';
import { PolicyLayout } from '@/components/shared/PolicyLayout';

export const metadata: Metadata = {
  title: 'Accessibility',
  description: 'Accessibility of this website and of the farm venue, plus how to ask for adjustments before your visit.',
  alternates: { canonical: 'https://thefarmschool.co.in/accessibility' },
};

const SECTIONS = [
  {
    heading: 'This website',
    paragraphs: [
      'Built mobile-first with semantic landmarks, a skip link, visible keyboard focus, labelled form fields, descriptive image text and colour contrast that meets WCAG AA.',
      'All animation is disabled automatically when your device requests reduced motion. The site works without JavaScript for reading and navigation.',
      'If any part of this site is difficult to use, tell us on WhatsApp and we will fix it and send you the information another way.',
    ],
  },
  {
    heading: 'The venue',
    paragraphs: [
      'Be honest with yourself about terrain: The Farm School is a working farm with uneven ground, unpaved paths, field bunds and natural surfaces. It is not a step-free built environment.',
      'Some areas can be reached by vehicle close to the activity, and seated, ground-level versions of most activities can be arranged. Tell us about mobility, sensory or medical requirements in your enquiry and we will design the visit around them rather than say no.',
    ],
  },
  {
    heading: 'Programme adjustments',
    paragraphs: [
      'Group sizes, pace, language, rest breaks, dietary requirements and sensory load can all be adjusted with advance notice. School visits are planned with the teachers who know the students best.',
    ],
  },
  {
    heading: 'Getting help',
    paragraphs: [
      'Call or WhatsApp +91 8979349520, or use the enquiry form on the Contact & Visit page. Ask for what you need: we would rather adapt a programme than have a family or child sit it out.',
    ],
  },
];

export default function AccessibilityPage() {
  return (
    <PolicyLayout
      title="Accessibility"
      intro="How this site is built to be usable, what the terrain at the farm is really like, and how to ask for adjustments."
      slug="/accessibility"
      updated="28 November 2026"
      sections={SECTIONS}
    />
  );
}
