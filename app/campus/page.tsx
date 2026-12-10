import type { Metadata } from 'next';
import Link from 'next/link';
import { FARM_VISIT_OPTIONS, SITE } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';

export const metadata: Metadata = {
  title: 'Visit the Farm',
  description:
    'Plan a Farm School experience: private farm tours, school field trips, community picnics, birthdays, short courses, workshops and seasonal experiences.',
  alternates: { canonical: 'https://thefarmschool.co.in/campus' },
};

export default function CampusPage() {
  return (
    <>
      <header className="container pt-[calc(var(--nav-h)+56px)] pb-12">
        <Reveal className="max-w-4xl">
          <p className="eyebrow">A living classroom rooted in a farm</p>
          <h1 className="hero-title mt-4 text-[clamp(2.75rem,5.4vw,4.75rem)]">
            Come to The Farm School
          </h1>
          <p className="lead mt-6 max-w-[62ch]">
            Visit our rural living classroom and explore learning through nature, food, animals,
            farming, artisans, communities and real-world experiences.
          </p>
          <p className="mt-4 text-ink-2">
            Find us at {SITE.address.line1}, {SITE.address.line2}.
          </p>
          <Link href="/contact?interest=Farm%20Visit" className="btn btn-primary btn-lg mt-7">
            Plan your farm visit
          </Link>
        </Reveal>
      </header>

      <section className="bg-paper-2 text-ink py-section" aria-labelledby="visit-options">
        <div className="container">
          <Reveal className="max-w-prose mb-10">
            <p className="eyebrow">Experiences at the farm</p>
            <h2 id="visit-options" className="section-title mt-3">
              Choose how you’d like to learn with us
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
        </div>
      </section>

      <section className="container py-section-s" aria-labelledby="visit-enquiry">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow">Dates, group size and details</p>
            <h2 id="visit-enquiry" className="section-title mt-3">
              Tell us what you have in mind
            </h2>
            <p className="lead mt-4">
              Share your preferred date, group size and experience. The team will confirm current
              availability, arrangements and any applicable pricing.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
            <Link href="/contact?interest=Farm%20Visit" className="btn btn-primary btn-lg">
              Enquire or book
            </Link>
            <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-lg">
              Open directions
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
