import type { Metadata } from 'next';
import Link from 'next/link';
import { CURRICULUM_MODULES } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { PageHero } from '@/components/layout/PageHero';

export const metadata: Metadata = {
  title: 'Our Living Curriculum',
  description:
    'Explore eight interconnected, real-world learning journeys at The Farm School, from soil and biodiversity to food, making, wellbeing and community.',
  alternates: { canonical: 'https://thefarmschool.co.in/programs' },
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our curriculum"
        title="A curriculum made of life."
        description="Every module begins with a real-world question and leads to an experience, an experiment, a project or something children create."
        image="/assets/programs/hero.jpg?v=2"
        imageAlt="Families and facilitators gathered together on the campus"
        action={{ href: '/contact?interest=School%20Collaboration', label: 'Bring learning to your school' }}
      />

      <section className="container curriculum-section" aria-labelledby="curriculum-list-title">
        <Reveal className="curriculum-section-heading">
          <div>
            <p className="eyebrow">Eight connected journeys</p>
            <h2 id="curriculum-list-title" className="section-title mt-3">
              Start with a question. Follow it into the world.
            </h2>
          </div>
          <p className="max-w-[42ch] text-ink-2 leading-relaxed">
            These are not isolated workshops. Each module can become a short course, school
            collaboration, farm experience or longer project.
          </p>
        </Reveal>

        <div className="curriculum-list">
          {CURRICULUM_MODULES.map((module, i) => (
            <Reveal key={module.id} as="article" className="curriculum-entry" delay={(i % 2) * 35}>
              <span className="curriculum-entry-number">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="curriculum-entry-title">{module.title}</h3>
              <p className="curriculum-entry-copy">{module.topics}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="curriculum-close">
        <div className="container curriculum-close-inner">
          <Reveal>
            <p className="eyebrow">Learning that travels</p>
            <h2 className="section-title mt-3">
              Bring a living classroom to your community.
            </h2>
          </Reveal>
          <Reveal delay={90} className="curriculum-close-actions">
            <Link href="/collaborate" className="btn btn-primary">
              Explore collaboration
            </Link>
            <Link href="/farm-club" className="btn btn-secondary">
              Farm Club
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
