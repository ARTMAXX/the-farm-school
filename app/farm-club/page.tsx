import type { Metadata } from 'next';
import Link from 'next/link';
import { FARM_CLUB } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { PageHero } from '@/components/layout/PageHero';

export const metadata: Metadata = {
  title: 'Farm Club: Sunday School',
  description:
    'A proposed Sunday learning community where children explore, make, think and build through hands-on projects, practitioners and a living curriculum.',
  alternates: { canonical: 'https://thefarmschool.co.in/farm-club' },
};

export default function FarmClubPage() {
  return (
    <>
      <PageHero
        eyebrow="Sunday School proposal"
        title="Farm Club"
        description={`${FARM_CLUB.positioning} ${FARM_CLUB.description}`}
        image="/assets/farm-club/farm-club-hero.jpg?v=2"
        imageAlt="Children digging in the soil while adults look on"
        action={{ href: '/contact?interest=Farm%20Club', label: 'Register your interest' }}
      />

      <section className="container farm-club-day" aria-labelledby="sunday-title">
        <Reveal className="farm-club-section-heading">
          <h2 id="sunday-title" className="section-title">
            A typical Sunday, from welcome to reflection.
          </h2>
        </Reveal>

        <ol className="sunday-sequence">
          {FARM_CLUB.sunday.map((step, i) => (
            <Reveal key={step.title} as="li" className="sunday-step" delay={(i % 3) * 40}>
              <span className="sunday-step-number">{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="membership-section py-section-s" aria-labelledby="membership-title">
        <div className="container">
          <Reveal className="farm-club-section-heading">
            <h2 id="membership-title" className="section-title">
              A first visit, a month, or a full term.
            </h2>
            <p className="text-ink-2 mt-4 max-w-[54ch]">
              The brief proposes these plans. Session dates, age groups, capacity and prices need
              confirmation from the Farm School team.
            </p>
          </Reveal>

          <div className="membership-layout">
            <article className="membership-trial">
              <h3 className="mt-4">{FARM_CLUB.plans[0].title}</h3>
              <p className="mt-3">{FARM_CLUB.plans[0].body}</p>
              <span className="membership-status">Dates and price to be confirmed</span>
            </article>
            <div className="membership-options">
              {FARM_CLUB.plans.slice(1).map((plan, i) => (
                <article key={plan.title} className="membership-row">
                  <span className="membership-row-index">0{i + 2}</span>
                  <div>
                    <h3>{plan.title}</h3>
                    <p>{plan.body}</p>
                  </div>
                  <span className="membership-status">To be confirmed</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container farm-club-journey" aria-labelledby="journey-title">
        <Reveal className="farm-club-section-heading">
          <h2 id="journey-title" className="section-title">
            A season of themes and things to make.
          </h2>
          <p className="text-ink-2 mt-4 max-w-[58ch]">
            This sample journey is proposed. Themes can rotate with seasons, age groups and ongoing
            projects.
          </p>
        </Reveal>
        <div className="journey-grid">
          {FARM_CLUB.journey.map((week) => (
            <article key={week.week} className="journey-entry">
              <span className="journey-week">Week {Number(week.week)}</span>
              <h3>{week.theme}</h3>
              <p>{week.project}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="farm-club-close">
        <div className="container farm-club-close-inner">
          <Reveal>
            <h2 className="section-title">
              Hear from us when dates and details are ready.
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <Link href="/contact?interest=Farm%20Club" className="btn btn-invert">
              Register your interest
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
