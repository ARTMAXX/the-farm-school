// The Farm School - Booking & Cancellation
import type { Metadata } from 'next';
import { PolicyLayout } from '@/components/shared/PolicyLayout';

export const metadata: Metadata = {
  title: 'Booking & Cancellation',
  description: 'How to confirm a booking at The Farm School, payment, rescheduling, weather, multi-day programmes and cancellation terms.',
  alternates: { canonical: 'https://thefarmschool.co.in/booking-terms' },
};

const SECTIONS = [
  {
    heading: 'Confirming a booking',
    paragraphs: [
      'Every visit requires prior registration: we do not accept walk-ins. Choose a participation category, share your dates and group details, and we return a curated proposal with programme content and pricing.',
      'A booking is confirmed once the required advance payment is received. You then receive directions, the itinerary and a pre-visit checklist.',
      'Programmes run primarily on Saturdays and Sundays. Special dates and customised programmes are subject to availability.',
    ],
  },
  {
    heading: 'Fees and inclusions',
    paragraphs: [
      'Fees are quoted per adult and per child as applicable to the programme, and typically include the experience, facilitation and the farm-to-table meal where the programme covers a meal.',
      'Transport, accommodation and any add-ons are quoted separately. Group rates apply from ten participants.',
    ],
  },
  {
    heading: 'Rescheduling and weather',
    paragraphs: [
      'Experiences continue in light rain, with covered areas available. In severe weather or a genuine operational issue we will propose an alternative date with no charge.',
      'You may reschedule a booking once at no cost when you inform us at least three days before the visit, subject to availability.',
    ],
  },
  {
    heading: 'Cancellation terms',
    paragraphs: [
      'Seven or more days before the visit: full refund. Three to six days before: 50% credit towards a future programme. Less than three days before: no refund, but the booking may be transferred to another available date.',
      'If we cancel a programme, you receive a full refund or a rescheduled date, at your choice.',
    ],
  },
  {
    heading: 'Multi-day and school programmes',
    paragraphs: [
      'Multi-day arrangements, recurring Farm Club sessions and school residencies are contracted separately with their own schedule, supervision and payment terms.',
    ],
  },
  {
    heading: 'Approved before publication',
    paragraphs: [
      'Final terms covering age restrictions, accessibility, safety supervision and refunds must be approved by the team before this page goes live. The figures above mirror the published FAQ and require sign-off.',
    ],
  },
];

export default function BookingTermsPage() {
  return (
    <PolicyLayout
      title="Booking & Cancellation"
      intro="How bookings are confirmed, what happens when it rains, and the cancellation terms that apply."
      slug="/booking-terms"
      updated="28 November 2026"
      sections={SECTIONS}
    />
  );
}
