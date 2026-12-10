import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND_COPY, DEVELOPMENT_AREAS, SITE } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { PageHero } from '@/components/layout/PageHero';

export const metadata: Metadata = {
  title: 'Our Story and Philosophy',
  description:
    'The Farm School is a Forest School rooted in a farm, connecting learning with nature, food, animals, farming, artisans and real-world experiences.',
  alternates: { canonical: 'https://thefarmschool.co.in/about' },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="Learning beyond four walls."
        description={BRAND_COPY.shortDescription}
        image="/assets/about/about-hero.jpg"
        imageAlt="Sunlight over an open field"
        action={{ href: '/programs', label: 'Explore our curriculum' }}
      />

      <section className="about-belief" aria-labelledby="about-belief-title">
        <div className="container about-belief-inner">
          <Reveal className="about-belief-copy">
            <p className="eyebrow">{BRAND_COPY.realWorldLine}</p>
            <h2 id="about-belief-title" className="section-title mt-3">
              Learning through real life.
            </h2>
            <p className="lead mt-5">
              Children and people learn best when they experience things first-hand. The world
              around us is a place to observe, question, experiment, make and create.
            </p>
            <p className="mt-5 text-ink-2 leading-relaxed">{BRAND_COPY.peopleText}</p>
          </Reveal>
          <Reveal className="about-belief-quote" delay={100}>
            <p>{BRAND_COPY.manifesto}</p>
            <span>{BRAND_COPY.learningLine}</span>
          </Reveal>
        </div>
      </section>

      <section className="container development-section" aria-labelledby="whole-child">
        <Reveal className="development-intro">
          <h2 id="whole-child" className="section-title">
            The heart of our approach is holistic development.
          </h2>
          <p className="lead mt-4">
            Our purpose is to nurture the whole child, not academic intelligence alone.
          </p>
        </Reveal>
        <div className="development-list">
          {DEVELOPMENT_AREAS.map((area) => (
            <article key={area.title} className="development-row">
              <h3>{area.title}</h3>
              <p>{area.body}</p>
            </article>
          ))}
          <p className="development-outcome">
            Curious, confident, compassionate, capable and independent individuals.
          </p>
        </div>
      </section>

      <section className="container about-partners" aria-labelledby="about-partners-title">
        <Reveal className="about-partners-intro">
          <h2 id="about-partners-title" className="section-title">
            Created with care. Rooted in a place.
          </h2>
        </Reveal>
        <div className="about-partners-grid">
          <Reveal as="article">
            <p className="eyebrow">Concept and curation</p>
            <p className="about-partner-copy">{SITE.credits}</p>
          </Reveal>
          <Reveal as="article" delay={90}>
            <p className="eyebrow">Hosting farm partner</p>
            <p className="about-partner-copy">{SITE.venuePartner.replace('Hosting Farm Partner: ', '')}</p>
          </Reveal>
        </div>
      </section>

      <section className="about-close">
        <div className="container about-close-inner">
          <Reveal>
            <h2 className="section-title">{BRAND_COPY.finalThought}</h2>
          </Reveal>
          <Reveal delay={90}>
            <Link href="/collaborate" className="btn btn-primary">
              Explore collaboration
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
