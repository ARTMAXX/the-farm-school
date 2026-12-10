import type { Metadata } from 'next';
import Link from 'next/link';
import { COLLABORATION_OFFERINGS, BRAND_COPY } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';

export const metadata: Metadata = {
  title: 'Collaborate with The Farm School',
  description:
    'Bring Farm School learning to schools, institutions, communities and organisations through Farm Labs, curriculum design, practitioner sessions and more.',
  alternates: { canonical: 'https://thefarmschool.co.in/collaborate' },
};

export default function CollaboratePage() {
  return (
    <>
      <header className="container pt-[calc(var(--nav-h)+56px)] pb-12">
        <Reveal className="max-w-4xl">
          <p className="eyebrow">{BRAND_COPY.finalThought}</p>
          <h1 className="hero-title mt-4 text-[clamp(2.75rem,5.4vw,4.75rem)]">
            Farm School Goes Places
          </h1>
          <p className="lead mt-6 max-w-[62ch]">
            We bring our philosophy and programmes to schools, institutions, communities and
            organisations. Learning can happen at the farm—and the approach can travel to you.
          </p>
          <Link href="/contact?interest=School%20Collaboration" className="btn btn-primary btn-lg mt-7">
            Start a collaboration enquiry
          </Link>
        </Reveal>
      </header>

      <section className="bg-paper-2 text-ink py-section" aria-labelledby="collaborate-options">
        <div className="container">
          <Reveal className="max-w-prose mb-10">
            <p className="eyebrow">Ways to work together</p>
            <h2 id="collaborate-options" className="section-title mt-3">
              Build a learning experience around your community
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {COLLABORATION_OFFERINGS.map((offering, i) => (
              <Reveal key={offering} delay={(i % 3) * 55} as="article" className="card p-6">
                <span className="figure text-accent">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="title-sm mt-4">{offering}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-section-s" aria-labelledby="collaborate-next">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow">Tell us what you’re planning</p>
            <h2 id="collaborate-next" className="section-title mt-3">
              Share your institution, group, location and preferred dates
            </h2>
            <p className="lead mt-4">
              The Farm School team can learn about your context and discuss a suitable collaboration.
              Programme details are shaped with the school or organisation.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
            <Link href="/contact?interest=School%20Collaboration" className="btn btn-primary btn-lg">
              Make an enquiry
            </Link>
            <Link href="/programs" className="btn btn-secondary btn-lg">
              Explore the curriculum
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
