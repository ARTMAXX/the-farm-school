import type { Metadata } from 'next';
import Link from 'next/link';
import { FARM_VISIT_OPTIONS } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { PageHero } from '@/components/layout/PageHero';

export const metadata: Metadata = {
  title: 'Experiences and Events',
  description:
    'Discover ways to learn with The Farm School through farm visits, school field trips, community gatherings, workshops and seasonal experiences.',
  alternates: { canonical: 'https://thefarmschool.co.in/events' },
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Experiences"
        title="Make a day of learning."
        description="Come for a farm visit, a school field trip, a community gathering, a workshop or a seasonal experience."
        image="/assets/curated/thali.jpg"
        imageAlt="White round food and chutney served on a green leaf beside red chilies"
        action={{ href: '/contact?interest=Farm%20Visit', label: 'Ask about dates' }}
      />

      <section className="container events-section" aria-labelledby="event-options">
        <Reveal className="events-heading">
          <h2 id="event-options" className="section-title">
            Find an experience for your group.
          </h2>
          <p className="mt-4 max-w-[50ch] text-ink-2 leading-relaxed">
            Availability and arrangements are confirmed with the Farm School team.
          </p>
        </Reveal>

        <div className="event-options-list">
          {FARM_VISIT_OPTIONS.map((item, i) => (
            <Reveal key={item.title} as="article" className="event-option" delay={(i % 2) * 35}>
              <span className="event-option-number">{String(i + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <Link
                href={`/contact?interest=Farm%20Visit&topic=${encodeURIComponent(item.title)}`}
                aria-label={`Ask about ${item.title}`}
              >
                Ask us <span aria-hidden="true">↗</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="events-school-band">
        <div className="container events-school-inner">
          <Reveal>
            <p className="eyebrow">Bringing a school or organisation?</p>
            <h2 className="section-title mt-3">
              Build a learning day around your group.
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <Link href="/collaborate" className="btn btn-invert">
              Explore collaboration
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
