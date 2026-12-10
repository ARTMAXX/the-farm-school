import type { Metadata } from 'next';
import Link from 'next/link';
import { FARM_VISIT_OPTIONS } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';

export const metadata: Metadata = {
  title: 'Experiences & Events',
  description:
    'Discover ways to learn with The Farm School through farm visits, school field trips, community gatherings, workshops and seasonal experiences.',
  alternates: { canonical: 'https://thefarmschool.co.in/events' },
};

export default function EventsPage() {
  return (
    <>
      <header className="container pt-[calc(var(--nav-h)+56px)] pb-12">
        <Reveal className="max-w-4xl">
          <p className="eyebrow">Learning through life</p>
          <h1 className="hero-title mt-4 text-[clamp(2.75rem,5.4vw,4.75rem)]">
            Experiences & events
          </h1>
          <p className="lead mt-6 max-w-[62ch]">
            Explore ways to come together at the farm. Dates, availability, arrangements and prices
            are confirmed directly with the Farm School team.
          </p>
        </Reveal>
      </header>

      <section className="container pb-section" aria-labelledby="event-options">
        <Reveal className="max-w-prose mb-10">
          <p className="eyebrow">Ways to take part</p>
          <h2 id="event-options" className="section-title mt-3">
            Find an experience for your group
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {FARM_VISIT_OPTIONS.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 55} as="article" className="card p-6">
              <span className="figure text-accent">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="title-sm mt-4">{item.title}</h3>
              <p className="text-sm text-ink-2 mt-3 leading-relaxed">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-paper-2 text-ink py-section-s">
        <div className="container">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow">Planning for a school or organisation?</p>
              <h2 className="section-title mt-3">Bring your questions and learning goals</h2>
              <p className="lead mt-4">
                Experiences can connect learning with real places, practitioners, nature and
                everyday life.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
              <Link href="/contact?interest=Farm%20Visit" className="btn btn-primary">
                Ask about availability
              </Link>
              <Link href="/collaborate" className="btn btn-secondary">
                School collaboration
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
