// The Farm School — Events & Picnics.
import type { Metadata } from 'next';
import { EXPERIENCE_GRID, PICNIC, SEASONAL_CALENDAR, SITE, wa } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { VisitButton } from '@/components/ui/VisitButton';
import { ButtonLink } from '@/components/ui/Button';
import { BotanicalRule } from '@/components/ui/Crest';

export const metadata: Metadata = {
  title: 'Events & Picnics',
  description:
    'The Community Picnic on Sunday, 6 December 2026 at Banjarewala Grunt Village: nine farm experiences, seasonal workshops, school learning journeys and family retreats through the year.',
  alternates: { canonical: 'https://thefarmschool.co.in/events' },
};

export default function EventsPage() {
  return (
    <>
      {/* ——— page header ——— */}
      <header className="container pt-[calc(var(--nav-h)+56px)] pb-12">
        <Reveal className="max-w-prose">
          <h1 className="hero-title text-[clamp(2.75rem,5.4vw,4.75rem)]">
            Days worth clearing the calendar for
          </h1>
          <p className="lead mt-6">
            Community picnics, seasonal workshops and learning journeys: open programmes that give
            families and schools a first taste of the farm.
          </p>
        </Reveal>
      </header>

      {/* ——— featured community picnic ——— */}
      <section className="container pb-section" aria-labelledby="picnic-title">
        <Reveal className="border border-rule rounded-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 photo-frame aspect-[4/3] lg:aspect-auto lg:min-h-[560px] rounded-none">
            <img src={PICNIC.image} alt={PICNIC.imageAlt} decoding="async" />
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10">
            <h2 id="picnic-title" className="section-title">
              {PICNIC.title}
            </h2>
            <p className="lead mt-3">
              A full day on the farm: eat from the source, meet the people who grow the food, and
              spend an unhurried Sunday outdoors.
            </p>

            <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              <div className="border-t border-rule pt-3">
                <dt className="label">Date</dt>
                <dd className="serif text-[1.35rem] leading-snug mt-1">{PICNIC.date}</dd>
              </div>
              <div className="border-t border-rule pt-3">
                <dt className="label">Time</dt>
                <dd className="serif text-[1.35rem] leading-snug mt-1">{PICNIC.time}</dd>
              </div>
              <div className="border-t border-rule pt-3">
                <dt className="label">Venue</dt>
                <dd className="text-sm text-ink-2 mt-1 leading-relaxed">
                  {PICNIC.venue}
                  <br />
                  {PICNIC.route}
                </dd>
              </div>
              <div className="border-t border-rule pt-3">
                <dt className="label">Fee</dt>
                <dd className="text-sm text-ink-2 mt-1 leading-relaxed">
                  <span className="block">
                    <strong className="text-ink">{PICNIC.feeAdult}</strong>
                  </span>
                  <span className="block">
                    <strong className="text-ink">{PICNIC.feeChild}</strong>
                  </span>
                  <span className="block mt-2">
                    UPI: <strong className="text-ink">{PICNIC.paymentUpi}</strong>
                  </span>
                  <span className="block mt-1">{PICNIC.note}</span>
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-3 mt-8">
              <ButtonLink href={PICNIC.registerUrl} variant="primary" size="lg" external>
                Register now
              </ButtonLink>
              <ButtonLink
                href={wa(`Hello The Farm School! I have a question about the Community Picnic on ${PICNIC.date}.`)}
                variant="secondary"
                size="lg"
                external
              >
                Ask a question
              </ButtonLink>
            </div>
            <p className="field-hint mt-4">
              Submit the form to register. The team will confirm your booking after payment. Questions? Email{' '}
              <a href={`mailto:${SITE.email}`} className="text-link">
                {SITE.email}
              </a>
              .
            </p>
          </div>
        </Reveal>
      </section>

      {/* ——— nine experiences ——— */}
      <section className="bg-paper-2 py-section" aria-labelledby="experiences-title">
        <div className="container">
          <Reveal className="max-w-prose mb-10">
            <h2 id="experiences-title" className="section-title">
              Nine experiences in one day
            </h2>
            <p className="lead mt-4">
              Everything on the picnic is hands-on: no demonstrations, no watching from the shade.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EXPERIENCE_GRID.map((item, i) => (
              <Reveal
                key={item.title}
                delay={(i % 3) * 70}
                as="article"
                className="card card-hover overflow-hidden flex flex-col"
              >
                <div className="photo-frame aspect-[16/10] rounded-none">
                  <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                </div>
                <div className="p-6 flex flex-col gap-2 flex-1">
                  <span className="figure text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="title-sm">{item.title}</h3>
                  <p className="text-sm text-ink-2 leading-relaxed">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— seasonal calendar ——— */}
      <section className="container py-section" aria-labelledby="calendar-title">
        <Reveal className="max-w-prose mb-10">
          <h2 id="calendar-title" className="section-title">
            Through the seasons
          </h2>
          <p className="lead mt-4">
            The calendar follows the harvest. Here is what the year holds beyond the December picnic.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SEASONAL_CALENDAR.map((item, i) => (
            <Reveal
              key={item.title}
              delay={(i % 2) * 70}
              as="article"
              className="card p-7 flex gap-5"
            >
              <span className="figure text-accent shrink-0 pt-1">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="title-sm">{item.title}</h3>
                <p className="label mt-1.5">{item.season}</p>
                <p className="text-sm text-ink-2 mt-2 leading-relaxed">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80} className="mt-10 flex flex-wrap items-center gap-4">
          <BotanicalRule className="text-accent" />
          <span className="text-sm text-ink-2">
            Planning a school trip or a group day? We build the day around your topic.
          </span>
          <VisitButton variant="secondary" topic="Group or school booking">
            Enquire for groups
          </VisitButton>
        </Reveal>
      </section>

      {/* ——— closing ——— */}
      <section className="bg-forest on-forest text-paper py-section-s" aria-labelledby="events-close">
        <div className="container flex flex-col md:flex-row md:items-end justify-between gap-8">
          <Reveal className="max-w-prose">
            <h2 id="events-close" className="serif text-paper text-[clamp(1.9rem,3.2vw,3rem)] leading-[1.06]">
              Bring the family, or bring the whole class
            </h2>
            <p className="mt-4 text-muted max-w-[46ch]">
              Tell us who is coming and what you hope they take home, and we will shape the day
              around it.
            </p>
          </Reveal>
          <Reveal delay={90} className="flex flex-wrap gap-3 shrink-0">
            <ButtonLink href={PICNIC.registerUrl} variant="ochre" size="lg" external>
              Register for the picnic
            </ButtonLink>
            <VisitButton variant="secondary" size="lg" className="text-paper border-onforest-line hover:bg-onforest-soft" topic="Events enquiry">
              Plan a private day
            </VisitButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
