// The Farm School — Our Living Curriculum.
import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND_COPY, CURRICULUM_MODULES } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';

export const metadata: Metadata = {
  title: 'Our Living Curriculum',
  description:
    'Explore eight interconnected, real-world learning journeys at The Farm School: from soil, seeds and biodiversity to food, making, wellbeing and community.',
  alternates: { canonical: 'https://thefarmschool.co.in/programs' },
};

export default function ProgramsPage() {
  return (
    <>
      <header className="container pt-[calc(var(--nav-h)+56px)] pb-12">
        <Reveal className="max-w-4xl">
          <p className="eyebrow">{BRAND_COPY.realWorldLine}</p>
          <h1 className="hero-title mt-4 text-[clamp(2.75rem,5.4vw,4.75rem)]">
            Explore Our Living Curriculum
          </h1>
          <p className="lead mt-6 max-w-[62ch]">
            Every module begins with a real-world question and leads to an experience, an
            experiment, a project or something children create. These are interconnected learning
            journeys, not isolated workshops.
          </p>
          <p className="mt-4 max-w-[62ch] text-ink-2">
            Each module can become a short course, school collaboration, farm experience or
            long-term project.
          </p>
        </Reveal>
      </header>

      <section className="container pb-section" aria-label="Eight curriculum modules">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CURRICULUM_MODULES.map((module, i) => (
            <Reveal
              key={module.id}
              delay={(i % 2) * 65}
              as="article"
              className="card card-hover p-6 sm:p-8"
            >
              <span className="figure text-accent">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="title-sm mt-4">{module.title}</h2>
              <p className="text-sm text-ink-2 mt-4 leading-relaxed">{module.topics}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-paper-2 text-ink py-section" aria-labelledby="curriculum-journeys">
        <div className="container">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow">Learning through life</p>
              <h2 id="curriculum-journeys" className="section-title mt-3">
                Real questions. Real experiences. Learning that connects.
              </h2>
              <p className="lead mt-4">
                {BRAND_COPY.peopleText}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
              <Link href="/farm-club" className="btn btn-primary">
                Explore Farm Club
              </Link>
              <Link href="/collaborate" className="btn btn-secondary">
                Collaborate with us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
