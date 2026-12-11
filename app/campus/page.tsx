import type { Metadata } from 'next';
import Link from 'next/link';
import { FARM_VISIT_OPTIONS, SITE } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { PageHero } from '@/components/layout/PageHero';

export const metadata: Metadata = {
  title: 'Visit the Farm',
  description:
    'Plan a Farm School experience: private farm tours, school field trips, community picnics, birthdays, short courses, workshops and seasonal experiences.',
  alternates: { canonical: 'https://thefarmschool.co.in/campus' },
};

export default function CampusPage() {
  return (
    <>
      <PageHero
        eyebrow="Visit the farm"
        title="Come to the farm."
        description="Explore learning through nature, food, animals, farming, artisans, communities and real-world experiences."
        image="/assets/hero-farm.jpg?v=2"
        imageAlt="The thatched pavilion and the farm campus"
        action={{ href: '/contact?interest=Farm%20Visit', label: 'Plan your farm visit' }}
      />

      <section className="container visit-options" aria-labelledby="visit-options-title">
        <Reveal className="visit-options-heading">
          <h2 id="visit-options-title" className="section-title">
            Choose an experience for your group.
          </h2>
          <p className="mt-4 max-w-[48ch] text-ink-2 leading-relaxed">
            Dates, availability, arrangements and pricing are confirmed directly with the team.
          </p>
        </Reveal>

        <div className="visit-options-list">
          {FARM_VISIT_OPTIONS.map((item, i) => (
            <Reveal key={item.title} as="article" className="visit-option" delay={(i % 2) * 35}>
              <span className="visit-option-index">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
              <Link
                href={`/contact?interest=Farm%20Visit&topic=${encodeURIComponent(item.title)}`}
                className="visit-option-link"
                aria-label={`Ask about ${item.title}`}
              >
                ↗
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="visit-location-band">
        <div className="container visit-location-inner">
          <Reveal>
            <p className="eyebrow">Find the farm</p>
            <h2 className="section-title mt-3">{SITE.address.line1}</h2>
            <p className="mt-3 text-paper-soft">
              {SITE.address.line2}. {SITE.address.route}.
            </p>
          </Reveal>
          <Reveal delay={90} className="visit-location-actions">
            <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-invert">
              Open directions
            </a>
            <Link href="/contact?interest=Farm%20Visit" className="btn btn-outline-light">
              Enquire about a visit
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
