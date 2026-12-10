// The Farm School — homepage built from the client-provided website brief.
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BRAND_COPY,
  CURRICULUM_MODULES,
  DEVELOPMENT_AREAS,
  LEARNING_PATHWAYS,
  SITE,
} from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { VisitButton } from '@/components/ui/VisitButton';
import { HeroBackground } from '@/components/home/HeroBackground';
import { HeroContent } from '@/components/home/HeroContent';

export const metadata: Metadata = {
  title: 'The World Is a Classroom',
  description: BRAND_COPY.shortDescription,
  alternates: { canonical: 'https://thefarmschool.co.in/' },
};

export default function HomePage() {
  return (
    <>
      <HeroBackground />
      <section className="relative z-[1] min-h-[100svh] flex flex-col justify-end md:justify-center overflow-hidden pb-10 md:pb-0 px-5 sm:px-8 md:px-10">
        <HeroContent />
        <div className="mt-7 flex items-center gap-3 text-white/70" aria-hidden="true">
          <span className="block w-px h-10 bg-white/40" />
          <span className="label text-white/70">Scroll to explore</span>
        </div>
      </section>

      <div className="relative z-10 bg-[rgba(15,22,17,0.9)] text-paper">
        {/* Learning philosophy */}
        <section className="container py-section-s" aria-labelledby="belief-title">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
            <div className="lg:col-span-5">
              <p className="eyebrow">{BRAND_COPY.realWorldLine}</p>
              <h2 id="belief-title" className="section-title mt-4">
                {BRAND_COPY.manifesto}
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="lead">
                At The Farm School, children and people learn best when they experience things
                first-hand. Through real-life projects, by observing, questioning, experimenting,
                making and creating—and by understanding how the world around them works.
              </p>
              <p className="mt-5 text-ink-2">
                {BRAND_COPY.peopleText}
              </p>
              <p className="mt-5 font-display text-[clamp(1.35rem,2.4vw,2rem)] leading-snug text-paper">
                {BRAND_COPY.learningLine}
              </p>
            </div>
          </Reveal>
        </section>

        {/* Holistic development */}
        <section className="bg-paper-2 py-section text-ink" aria-labelledby="development-title">
          <div className="container">
            <Reveal className="max-w-prose mb-10">
              <p className="eyebrow">The heart of our approach</p>
              <h2 id="development-title" className="section-title mt-3">
                Nurturing the whole child
              </h2>
              <p className="lead mt-4">
                Our purpose is holistic development—not academic intelligence alone.
              </p>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {DEVELOPMENT_AREAS.map((area, i) => (
                <Reveal key={area.title} delay={(i % 3) * 55} as="article" className="card p-6">
                  <span className="figure text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="title-sm mt-4">{area.title}</h3>
                  <p className="text-sm text-ink-2 mt-2 leading-relaxed">{area.body}</p>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 font-display text-[clamp(1.3rem,2vw,1.8rem)] leading-snug max-w-[42ch]">
              Curious, confident, compassionate, capable and independent individuals.
            </p>
          </div>
        </section>

        {/* Three clear ways to participate */}
        <section className="container py-section" aria-labelledby="pathways-title">
          <Reveal className="max-w-prose mb-10">
            <p className="eyebrow">Find your way in</p>
            <h2 id="pathways-title" className="section-title mt-3">
              Three ways to experience The Farm School
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {LEARNING_PATHWAYS.map((path, i) => (
              <Reveal
                key={path.id}
                delay={i * 70}
                as="article"
                className="card card-hover p-7 sm:p-8 flex flex-col min-h-[300px]"
              >
                <span className="figure text-accent">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="title-sm mt-5">{path.title}</h3>
                <p className="text-sm text-ink-2 mt-3 leading-relaxed flex-1">{path.body}</p>
                <Link href={path.href} className="text-link mt-7 self-start">
                  {path.cta} <span aria-hidden="true">↗</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Living curriculum preview */}
        <section className="bg-paper-2 py-section text-ink" aria-labelledby="curriculum-title">
          <div className="container">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-prose">
                <p className="eyebrow">Explore our living curriculum</p>
                <h2 id="curriculum-title" className="section-title mt-3">
                  Every question leads somewhere
                </h2>
                <p className="lead mt-4">
                  Each module begins with a real-world question and leads to an experience, an
                  experiment, a project or something children create.
                </p>
              </div>
              <Link href="/programs" className="text-link shrink-0">
                Explore all eight modules <span aria-hidden="true">↗</span>
              </Link>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
              {CURRICULUM_MODULES.map((module, i) => (
                <Reveal key={module.id} delay={(i % 4) * 45} as="article" className="card p-5 sm:p-6">
                  <span className="figure text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="title-sm mt-3">{module.title}</h3>
                  <p className="mt-3 text-sm text-ink-2 leading-relaxed">{module.topics}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Upcoming experiences — no dates or prices are displayed until confirmed. */}
        <section className="container py-section-s" aria-labelledby="upcoming-title">
          <Reveal className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end border-t border-rule pt-8">
            <div className="md:col-span-8">
              <p className="eyebrow">Upcoming experiences</p>
              <h2 id="upcoming-title" className="section-title mt-3">
                Make room for a day of learning
              </h2>
              <p className="mt-4 text-ink-2 max-w-[58ch]">
                Ask the team about current dates, availability and details for Farm School
                experiences.
              </p>
            </div>
            <div className="md:col-span-4 flex flex-wrap gap-3 md:justify-end">
              <Link href="/events" className="btn btn-primary">
                Explore experiences
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Ask about dates
              </Link>
            </div>
          </Reveal>
        </section>

        {/* Closing */}
        <section className="container py-section-s" aria-labelledby="closing-title">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow">{SITE.address.line1} · {SITE.address.line2}</p>
              <h2 id="closing-title" className="font-display text-[clamp(2rem,4vw,3.8rem)] leading-[1.05] mt-4">
                {BRAND_COPY.closing}
              </h2>
            </div>
            <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
              <VisitButton variant="primary" size="lg" topic="Farm visit enquiry">
                Book an experience
              </VisitButton>
              <Link href="/collaborate" className="btn btn-secondary btn-lg">
                Collaborate
              </Link>
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
