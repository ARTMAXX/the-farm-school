import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BRAND_COPY,
  CURRICULUM_MODULES,
  DEVELOPMENT_AREAS,
  FARM_CLUB,
  LEARNING_PATHWAYS,
} from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { HeroBackground } from '@/components/home/HeroBackground';
import { HeroContent } from '@/components/home/HeroContent';

export const metadata: Metadata = {
  title: 'The World Is a Classroom',
  description: BRAND_COPY.shortDescription,
  alternates: { canonical: 'https://thefarmschool.co.in/' },
};

const PATHWAY_IMAGES = [
  {
    src: '/assets/curated/dairy.jpg?v=2',
    alt: 'A woman feeding the goats in the shed',
  },
  {
    src: '/assets/curated/farming.jpg?v=2',
    alt: 'The tractor and the hut at the edge of the fields',
  },
  {
    src: '/assets/home/come-campus.jpg?v=2',
    alt: 'A sunny courtyard with a table and hay bales on the campus',
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate z-[1] min-h-[100dvh] flex flex-col justify-end md:justify-center overflow-hidden px-5 pb-12 sm:px-8 md:px-10 md:pb-0">
        <HeroBackground />
        <HeroContent />
      </section>

      <div className="relative z-10 bg-paper text-ink">
        <section className="container py-section-s lg:py-section" aria-labelledby="belief-title">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">{BRAND_COPY.realWorldLine}</p>
              <h2 id="belief-title" className="section-title mt-4">
                {BRAND_COPY.manifesto}
              </h2>
              <p className="lead mt-6">{BRAND_COPY.learningLine}</p>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={90}>
              <figure className="editorial-photo">
                <img
                  src="/assets/curated/farming.jpg?v=2"
                  alt="The tractor and the hut at the edge of the fields"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <p className="visual-note">Illustrative photo</p>
              <p className="mt-5 max-w-[58ch] text-ink-2 leading-relaxed">
                At The Farm School, children and people learn best through first-hand experience.
                They observe, question, experiment, make and create while discovering how the world
                around them works.
              </p>
              <p className="mt-4 max-w-[58ch] text-ink-2 leading-relaxed">{BRAND_COPY.peopleText}</p>
            </Reveal>
          </div>
        </section>

        <section className="pathways-section py-section-s lg:py-section" aria-labelledby="pathways-title">
          <div className="container">
            <Reveal className="mb-10 max-w-3xl lg:mb-14">
              <h2 id="pathways-title" className="section-title">
                Learning can start here, at your school, or on a Sunday.
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <Reveal as="article" className="lg:col-span-7">
                <Link href={LEARNING_PATHWAYS[0].href} className="pathway-main-link">
                  <img
                    className="pathway-main-image"
                    src={PATHWAY_IMAGES[0].src}
                    alt={PATHWAY_IMAGES[0].alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="visual-note">Illustrative image</span>
                  <span className="pathway-arrow" aria-hidden="true">↗</span>
                  <div className="mt-5 flex items-start justify-between gap-6">
                    <div>
                      <h3 className="pathway-title">{LEARNING_PATHWAYS[0].title}</h3>
                      <p className="mt-3 max-w-[56ch] text-ink-2 leading-relaxed">
                        {LEARNING_PATHWAYS[0].body}
                      </p>
                    </div>
                  </div>
                  <span className="text-link mt-5">{LEARNING_PATHWAYS[0].cta}</span>
                </Link>
              </Reveal>

              <div className="flex flex-col gap-9 lg:col-span-5 lg:gap-12">
                {LEARNING_PATHWAYS.slice(1).map((path, i) => (
                  <Reveal key={path.id} as="article" delay={i * 80}>
                    <Link href={path.href} className="pathway-side-link">
                      <figure className="pathway-side-media">
                        <img
                          className="pathway-side-image"
                          src={PATHWAY_IMAGES[i + 1].src}
                          alt={PATHWAY_IMAGES[i + 1].alt}
                          loading="lazy"
                          decoding="async"
                        />
                        <figcaption className="visual-note">Illustrative image</figcaption>
                      </figure>
                      <div className="pathway-side-copy">
                        <h3 className="pathway-title">{path.title}</h3>
                        <p className="mt-2 text-sm text-ink-2 leading-relaxed">{path.body}</p>
                        <span className="text-link mt-3">{path.cta}</span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container py-section-s lg:py-section" aria-labelledby="development-title">
          <Reveal className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 id="development-title" className="section-title">
                Nurturing the whole child
              </h2>
              <p className="mt-5 max-w-[38ch] text-ink-2 leading-relaxed">
                Our purpose is holistic development, not academic intelligence alone.
              </p>
            </div>
            <div className="development-list lg:col-span-8">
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
          </Reveal>
        </section>

        <section className="curriculum-feature py-section-s lg:py-section" aria-labelledby="curriculum-title">
          <div className="container">
            <Reveal className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <h2 id="curriculum-title" className="section-title">
                  Every module begins with a real-world question.
                </h2>
                <p className="lead mt-5">
                  Each journey leads to an experience, an experiment, a project or something
                  children create.
                </p>
                <Link href="/programs" className="btn btn-primary mt-7">
                  Explore the curriculum
                </Link>
              </div>
              <div className="module-index lg:col-span-7">
                {CURRICULUM_MODULES.slice(0, 5).map((module, i) => (
                  <Link href="/programs" key={module.id} className="module-index-row">
                    <span className="module-index-number">{String(i + 1).padStart(2, '0')}</span>
                    <span className="module-index-title">{module.title}</span>
                    <span className="module-index-arrow" aria-hidden="true">↗</span>
                  </Link>
                ))}
                <p className="mt-4 text-sm text-muted">
                  Five of eight learning journeys. Explore all eight on the curriculum page.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="container py-section-s lg:py-section" aria-labelledby="farm-club-title">
          <Reveal className="club-feature">
            <figure className="club-feature-image">
              <img
                src="/assets/curated/community.jpg?v=2"
                alt="Families seated together on hay bales"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="visual-note">Illustrative photo</figcaption>
            </figure>
            <div className="club-feature-copy">
              <h2 id="farm-club-title" className="section-title">
                {FARM_CLUB.positioning}
              </h2>
              <p className="mt-4 max-w-[48ch] text-ink-2 leading-relaxed">{FARM_CLUB.description}</p>
              <Link href="/farm-club" className="btn btn-primary mt-7">
                Discover Farm Club
              </Link>
              <p className="mt-4 text-xs text-muted">
                Session dates, age groups, capacity and prices are still to be confirmed.
              </p>
            </div>
          </Reveal>
        </section>

        <section className="experience-band" aria-labelledby="experience-title">
          <div className="container experience-band-inner">
            <Reveal>
              <h2 id="experience-title" className="section-title">
                Ask us about upcoming experiences.
              </h2>
              <p className="mt-4 max-w-[52ch] text-ink-2 leading-relaxed">
                Visit types, dates, arrangements and prices are confirmed directly with the team.
              </p>
            </Reveal>
            <Reveal delay={90} className="experience-actions">
              <Link href="/events" className="btn btn-invert">
                Explore experiences
              </Link>
              <Link href="/contact?interest=Farm%20Visit" className="btn btn-invert">
                Plan a visit
              </Link>
            </Reveal>
          </div>
        </section>
      </div>
    </>
  );
}
