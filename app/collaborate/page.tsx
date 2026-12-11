import type { Metadata } from 'next';
import Link from 'next/link';
import { COLLABORATION_OFFERINGS, BRAND_COPY } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { PageHero } from '@/components/layout/PageHero';

export const metadata: Metadata = {
  title: 'Collaborate with The Farm School',
  description:
    'Bring Farm School learning to schools, institutions, communities and organisations through Farm Labs, curriculum design, practitioner sessions and more.',
  alternates: { canonical: 'https://thefarmschool.co.in/collaborate' },
};

export default function CollaboratePage() {
  return (
    <>
      <PageHero
        eyebrow="Schools and organisations"
        title="Farm School Goes Places."
        description="We bring our philosophy and programmes to schools, institutions, communities and organisations."
        image="/assets/join/join-hero.jpg?v=2"
        imageAlt="A group of parents and children gathered together under the pavilion"
        action={{ href: '/contact?interest=School%20Collaboration', label: 'Start a conversation' }}
      />

      <section className="container collaborate-section" aria-labelledby="collaborate-options">
        <Reveal className="collaborate-heading">
          <h2 id="collaborate-options" className="section-title">
            Build a learning experience around your community.
          </h2>
          <p className="mt-4 max-w-[48ch] text-ink-2 leading-relaxed">
            The Farm School approach can travel beyond the farm. Share your setting and learning
            goals, and the team can discuss a suitable collaboration.
          </p>
        </Reveal>

        <div className="collaboration-list">
          {COLLABORATION_OFFERINGS.map((offering, i) => (
            <Reveal key={offering} as="article" className="collaboration-row" delay={(i % 2) * 35}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{offering}</h3>
              <span className="collaboration-arrow" aria-hidden="true">↗</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="collaboration-close">
        <div className="container collaboration-close-inner">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Real People. Real Places. Real Projects.</p>
            <h2 className="section-title mt-3">{BRAND_COPY.finalThought}</h2>
            <p className="mt-4 text-paper-soft max-w-[56ch]">
              Tell us your institution, group, location and preferred dates. Programme details are
              shaped with each school or organisation.
            </p>
          </Reveal>
          <Reveal delay={90}>
            <Link href="/contact?interest=School%20Collaboration" className="btn btn-invert">
              Make an enquiry
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
