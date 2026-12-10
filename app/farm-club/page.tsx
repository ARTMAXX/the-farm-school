// The Farm School — proposed Farm Club / Sunday School programme.
import type { Metadata } from 'next';
import Link from 'next/link';
import { FARM_CLUB } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';

export const metadata: Metadata = {
  title: 'Farm Club — Sunday School',
  description:
    'A proposed Sunday learning community where children explore, make, think and build through hands-on projects, practitioners and a living curriculum.',
  alternates: { canonical: 'https://thefarmschool.co.in/farm-club' },
};

export default function FarmClubPage() {
  return (
    <>
      <header className="container pt-[calc(var(--nav-h)+56px)] pb-12">
        <Reveal className="max-w-4xl">
          <p className="eyebrow">Sunday School · Farm Club</p>
          <h1 className="hero-title mt-4 text-[clamp(2.75rem,5.4vw,4.75rem)]">
            One Sunday. One Living Classroom. A Lifetime of Learning.
          </h1>
          <p className="lead mt-6 max-w-[62ch]">{FARM_CLUB.description}</p>
          <p className="mt-4 text-ink-2 max-w-[62ch]">
            The brief leaves age groups, dates, session times, capacity and membership prices to be
            confirmed by the Farm School team.
          </p>
          <Link href="/contact?interest=Farm%20Club" className="btn btn-primary btn-lg mt-7">
            Ask about Farm Club
          </Link>
        </Reveal>
      </header>

      <section className="bg-paper-2 text-ink py-section" aria-labelledby="sunday-title">
        <div className="container">
          <Reveal className="max-w-prose mb-10">
            <p className="eyebrow">A typical Farm Club Sunday</p>
            <h2 id="sunday-title" className="section-title mt-3">
              A day shaped by questions and discovery
            </h2>
          </Reveal>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-3 list-none p-0 m-0">
            {FARM_CLUB.sunday.map((step, i) => (
              <Reveal key={step.title} delay={(i % 2) * 55} as="li" className="card p-6">
                <span className="figure text-accent">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="title-sm mt-3">{step.title}</h3>
                <p className="text-sm text-ink-2 mt-2 leading-relaxed">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="container py-section" aria-labelledby="membership-title">
        <Reveal className="max-w-prose mb-8">
          <p className="eyebrow">Proposed membership options</p>
          <h2 id="membership-title" className="section-title mt-3">
            Choose a way to begin
          </h2>
          <p className="lead mt-4">
            Plan names and inclusions are from the client brief. Prices and availability have not
            yet been confirmed.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {FARM_CLUB.plans.map((plan, i) => (
            <Reveal key={plan.title} delay={i * 55} as="article" className="card p-6">
              <span className="figure text-accent">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="title-sm mt-4">{plan.title}</h3>
              <p className="text-sm text-ink-2 mt-3 leading-relaxed">{plan.body}</p>
              <p className="label mt-5">Price and dates to be confirmed</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-paper-2 text-ink py-section" aria-labelledby="journey-title">
        <div className="container">
          <Reveal className="max-w-prose mb-8">
            <p className="eyebrow">Sample journey · proposed</p>
            <h2 id="journey-title" className="section-title mt-3">
              Twelve weeks of questions, themes and making
            </h2>
            <p className="lead mt-4">
              This sample sequence can rotate with seasons, age groups and ongoing projects.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {FARM_CLUB.journey.map((week) => (
              <Reveal key={week.week} as="article" className="card p-5 flex gap-4">
                <span className="figure text-accent shrink-0">W{week.week}</span>
                <div>
                  <h3 className="font-semibold">{week.theme}</h3>
                  <p className="text-sm text-ink-2 mt-1">{week.project}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="field-hint mt-6">{FARM_CLUB.note}</p>
        </div>
      </section>

      <section className="container py-section-s" aria-labelledby="benefits-title">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <p className="eyebrow">Possible member benefits</p>
            <h2 id="benefits-title" className="section-title mt-3">
              Learning that continues beyond Sunday
            </h2>
          </div>
          <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 list-none p-0 m-0">
            {FARM_CLUB.benefits.map((benefit) => (
              <li key={benefit} className="flex gap-3 border-t border-rule pt-4 text-ink-2">
                <span className="dot mt-2" aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="mt-10 flex flex-wrap items-center gap-4">
          <p className="text-sm text-ink-2">
            Want to hear when details are confirmed? Contact the team to register your interest.
          </p>
          <Link href="/contact?interest=Farm%20Club" className="btn btn-primary">
            Register your interest
          </Link>
        </Reveal>
      </section>
    </>
  );
}
