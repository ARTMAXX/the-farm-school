import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND_COPY, DEVELOPMENT_AREAS, FOUNDER, SITE } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { PageHero } from '@/components/layout/PageHero';

export const metadata: Metadata = {
  title: 'Our Story and Philosophy',
  description:
    'The Farm School is a Forest School rooted in a farm, connecting learning with nature, food, animals, farming, artisans and real-world experiences.',
  alternates: { canonical: 'https://thefarmschool.co.in/about' },
};

const CAMPUS_STRIP = [
  {
    src: '/assets/gallery/thumb/outdoor-class.jpg?v=2',
    alt: 'Children and facilitators seated in a semicircle outdoors',
    caption: 'Learning outdoors, every day',
  },
  {
    src: '/assets/gallery/thumb/dairy.jpg?v=2',
    alt: 'A woman feeding the goats at the shed',
    caption: 'Animals are part of the day',
  },
  {
    src: '/assets/gallery/thumb/cane-weaving.jpg?v=2',
    alt: 'A woman grinding grain on a stone mill while another woman watches',
    caption: 'Grain, ground by hand',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="Learning beyond four walls."
        description={BRAND_COPY.shortDescription}
        image="/assets/about/about-hero.jpg?v=2"
        imageAlt="Two women standing beneath the thatched gazebo at the centre of the campus"
        caption="The gazebo at the heart of the campus"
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

      <section className="container py-section-s lg:py-section" aria-labelledby="about-gallery-title">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <p className="eyebrow">From the campus</p>
            <h2 id="about-gallery-title" className="section-title mt-3">
              The place behind the philosophy.
            </h2>
          </div>
          <Link href="/gallery" className="btn btn-secondary">
            See the full gallery
          </Link>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {CAMPUS_STRIP.map((photo) => (
            <figure key={photo.src}>
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full rounded-card object-cover"
              />
              <figcaption className="mt-2.5 font-mono text-[0.62rem] uppercase tracking-[0.13em] text-muted">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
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

      <section className="container founder-teaser" aria-labelledby="founder-teaser-title">
        <Reveal className="founder-teaser-figure">
          <figure>
            <img
              className="founder-teaser-image"
              src={FOUNDER.image}
              alt={FOUNDER.imageAlt}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="visual-note">
              Richa Aggarwal, founder of The Farm School
            </figcaption>
          </figure>
        </Reveal>
        <Reveal className="founder-teaser-copy" delay={90}>
          <p className="eyebrow">A message from the founder</p>
          <h2 id="founder-teaser-title" className="section-title mt-3">
            A vision beyond classrooms.
          </h2>
          <blockquote className="founder-teaser-quote mt-6">“{FOUNDER.quote}”</blockquote>
          <p className="founder-teaser-role">
            {FOUNDER.name} · {FOUNDER.role}
          </p>
          <Link href="/founder" className="btn btn-secondary mt-6">
            Read the founder’s letter
          </Link>
        </Reveal>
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
