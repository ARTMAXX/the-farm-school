// The Farm School — Home.
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  HERO,
  MANIFESTO,
  PILLARS,
  PICNIC,
} from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { ButtonLink } from '@/components/ui/Button';
import { VisitButton } from '@/components/ui/VisitButton';
import { BotanicalRule } from '@/components/ui/Crest';
import { DayRhythm } from '@/components/home/DayRhythm';
import { Voices } from '@/components/home/Voices';

export const metadata: Metadata = {
  title: 'Experiential Learning on a Farm Campus near Dehradun',
  description:
    'The Farm School is an experiential, nature-based learning community at Banjarewala Grunt Village near Biharigarh: farm-to-table days, artisan craft and child-led inquiry for children and families.',
  alternates: { canonical: 'https://thefarmschool.co.in/' },
};

const PILLAR_SPAN: Record<string, string> = {
  wide: 'md:col-span-2',
  standard: '',
  tall: '',
};

export default function HomePage() {
  return (
    <>
      {/* ——— 01 · Stage hero ——— */}
      <section className="relative min-h-[88svh] flex items-center overflow-hidden hero-media pt-nav">
        <img
          src={HERO.image}
          alt={HERO.imageAlt}
          className="absolute inset-0 w-full h-full object-cover"
          decoding="async"
        />
        <div className="stage-scrim absolute inset-0" aria-hidden="true" />

        <div className="container relative w-full pt-20 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <h1 className="hero-title">Where childhood grows wild, rooted &amp; curious</h1>
                <p className="lead mt-6">{HERO.lede}</p>
                <div className="flex flex-wrap gap-3 mt-8">
                  <ButtonLink href="/programs" variant="primary" size="lg">
                    Explore Programs
                  </ButtonLink>
                  <VisitButton variant="secondary" size="lg" topic="Campus visit">
                    Book a Campus Visit
                  </VisitButton>
                </div>
                <p className="label mt-6">Banjarewala Grunt Village, near Biharigarh</p>
              </Reveal>
            </div>

            <Reveal delay={140} className="lg:col-span-4">
              <aside className="bg-paper-3 border border-rule rounded-card p-6">
                <p className="label">{PICNIC.eyebrow}</p>
                <p className="serif text-[1.75rem] leading-tight mt-2">{PICNIC.title}</p>
                <p className="text-sm text-ink-2 mt-2">{PICNIC.date}</p>
                <p className="text-sm text-ink-2">{PICNIC.venue}</p>
                <Link href="/events" className="text-link mt-4">
                  See the full day
                </Link>
              </aside>
            </Reveal>
          </div>

          <div className="mt-12 flex items-center gap-3 text-muted" aria-hidden="true">
            <span className="block w-px h-10 bg-rule" />
            <span className="label">Scroll</span>
          </div>
        </div>
      </section>

      {/* ——— 02 · Manifesto ——— */}
      <section className="container py-section-s flex flex-col items-center text-center">
        <Reveal>
          <BotanicalRule className="text-accent mx-auto" />
          <h2 className="serif text-[clamp(1.55rem,2.7vw,2.5rem)] leading-[1.34] max-w-[30ch] mx-auto mt-8">
            {MANIFESTO.body}
          </h2>
        </Reveal>
      </section>

      {/* ——— 03 · Four pillars ——— */}
      <section className="container pb-section" aria-labelledby="pillars-title">
        <Reveal className="max-w-prose mb-10">
          <h2 id="pillars-title" className="section-title">
            Four ways the land teaches
          </h2>
          <p className="lead mt-4">
            Soil, hand, mind and table: every day leans on the same four foundations.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PILLARS.map((pillar, i) => (
            <Reveal
              key={pillar.id}
              delay={i * 70}
              className={PILLAR_SPAN[pillar.span]}
              as="article"
            >
              <div className="photo-frame aspect-[4/3] md:aspect-[16/10] h-full">
                <img src={pillar.image} alt={pillar.imageAlt} loading="lazy" decoding="async" />
                <div className="caption-scrim absolute inset-0" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 z-[2]">
                  <h3 className="title-sm text-paper">{pillar.title}</h3>
                  <p className="text-sm text-paper-soft mt-2 max-w-[48ch] leading-relaxed">
                    {pillar.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ——— 04 · The rhythm of a day ——— */}
      <section className="bg-paper-2 py-section" aria-labelledby="day-title">
        <div className="container">
          <Reveal className="max-w-prose mb-10">
            <h2 id="day-title" className="section-title">
              The rhythm of a day
            </h2>
            <p className="lead mt-4">
              One day, four movements, and no two of them finish the same way.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <DayRhythm />
          </Reveal>
        </div>
      </section>

      {/* ——— 05 · Community picnic spotlight ——— */}
      <section className="container py-section" aria-labelledby="picnic-title">
        <Reveal className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-rule rounded-card overflow-hidden">
          <div className="photo-frame aspect-[4/3] lg:aspect-auto lg:min-h-[520px] rounded-none">
            <img src={PICNIC.image} alt={PICNIC.imageAlt} loading="lazy" decoding="async" />
          </div>

          <div className="on-forest bg-forest text-paper p-7 sm:p-10 flex flex-col justify-center">
            <h2 id="picnic-title" className="serif text-paper text-[clamp(2rem,3vw,3rem)] leading-[1.05]">
              {PICNIC.title}
            </h2>

            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex gap-3 border-t border-rule pt-3">
                <dt className="label text-muted w-20 shrink-0">Date</dt>
                <dd className="text-paper">{PICNIC.date}</dd>
              </div>
              <div className="flex gap-3 border-t border-rule pt-3">
                <dt className="label text-muted w-20 shrink-0">Venue</dt>
                <dd className="text-paper">
                  {PICNIC.venue}, {PICNIC.route}
                </dd>
              </div>
              <div className="flex gap-3 border-t border-rule pt-3">
                <dt className="label text-muted w-20 shrink-0">Fee</dt>
                <dd className="text-paper">
                  <span className="block">{PICNIC.feeAdult}</span>
                  <span className="block">{PICNIC.feeChild}</span>
                </dd>
              </div>
            </dl>

            <ul className="mt-6 space-y-2 text-sm text-paper-soft list-none p-0">
              {PICNIC.experiences.slice(0, 5).map(item => (
                <li key={item} className="flex gap-3">
                  <span className="dot" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 mt-8">
              <ButtonLink href={PICNIC.registerUrl} variant="ochre" size="lg" external>
                Register now
              </ButtonLink>
              <ButtonLink href="/events" variant="secondary" size="lg" className="text-paper border-onforest-line hover:bg-onforest-soft">
                All experiences
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ——— 06 · Parent voices ——— */}
      <section className="bg-paper-2 py-section" aria-labelledby="voices-title">
        <div className="container">
          <Reveal className="max-w-prose mb-10">
            <h2 id="voices-title" className="section-title">
              Parent voices
            </h2>
            <p className="lead mt-4">What families and teachers tell us after a day in the field.</p>
          </Reveal>
          <Reveal delay={80}>
            <Voices />
          </Reveal>
        </div>
      </section>

      {/* ——— 07 · Closing invitation ——— */}
      <section className="bg-ochre-deep text-paper py-section" aria-labelledby="invite-title">
        <div className="container flex flex-col md:flex-row md:items-end justify-between gap-8">
          <Reveal className="max-w-prose">
            <h2 id="invite-title" className="serif text-paper text-[clamp(2rem,3.4vw,3.25rem)] leading-[1.05]">
              Come and see it for yourself
            </h2>
            <p className="mt-4 text-paper max-w-[46ch]">
              Walk the fields with a facilitator, meet the team and watch a working morning unfold
              before you decide anything.
            </p>
          </Reveal>
          <Reveal delay={100} className="flex flex-wrap gap-3 shrink-0">
            <VisitButton variant="invert" size="lg" topic="Campus visit">
              Book a Campus Visit
            </VisitButton>
            <ButtonLink
              href="tel:+918979349520"
              variant="secondary"
              size="lg"
              className="text-paper border-onforest-line hover:bg-onforest-soft"
            >
              Call the campus
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
