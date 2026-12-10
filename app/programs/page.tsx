// The Farm School — Programs & Curriculum.
import type { Metadata } from 'next';
import { NUTRITION, PROGRAM_TABS } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { Tabs } from '@/components/ui/Tabs';
import { VisitButton } from '@/components/ui/VisitButton';
import { ButtonLink } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Programs & Curriculum',
  description:
    'Early Years Seedlings, Primary Explorers, Middle Years Stewards and weekend farm workshops: daily rhythm, learning outcomes and the farm-to-table kitchen at The Farm School.',
  alternates: { canonical: 'https://thefarmschool.co.in/programs' },
};

export default function ProgramsPage() {
  return (
    <>
      {/* ——— page header ——— */}
      <header className="container pt-[calc(var(--nav-h)+56px)] pb-12">
        <Reveal className="max-w-prose">
          <h1 className="hero-title text-[clamp(2.75rem,5.4vw,4.75rem)]">
            A curriculum with weather
          </h1>
          <p className="lead mt-6">
            Four programmes, one idea: children learn more from work that matters than from work that
            is marked. Choose an age group to see how the day is built.
          </p>
        </Reveal>
      </header>

      {/* ——— program selector ——— */}
      <section className="container pb-section" aria-label="Program selector">
        <Reveal>
          <Tabs
            label="Choose a programme"
            tabs={PROGRAM_TABS.map(tab => ({
              id: tab.id,
              label: tab.label,
              content: (
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-5">
                    <span className="tag">{tab.ages}</span>
                  </div>
                  <p className="lead">{tab.summary}</p>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-10">
                    <div className="lg:col-span-5">
                      <h3 className="label mb-4">The shape of the day</h3>
                      <ol className="list-none p-0 m-0 space-y-4">
                        {tab.rhythm.map((step, i) => (
                          <li key={step} className="flex gap-4 border-t border-rule pt-4">
                            <span className="figure shrink-0">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span className="text-sm text-ink-2 leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="lg:col-span-4">
                      <h3 className="label mb-4">What they carry out</h3>
                      <ul className="list-none p-0 m-0 space-y-3">
                        {tab.outcomes.map(outcome => (
                          <li key={outcome} className="flex gap-3 text-sm text-ink-2 leading-relaxed">
                            <span className="dot" aria-hidden="true" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-3">
                      <div className="card p-6 h-full">
                        <h3 className="label mb-3">Literacy & numeracy</h3>
                        <p className="text-sm text-ink-2 leading-relaxed">{tab.integration}</p>
                        <h3 className="label mt-6 mb-3">Group size</h3>
                        <p className="text-sm text-ink-2 leading-relaxed">{tab.ratio}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 mt-10">
                    <VisitButton variant="primary" topic={`Programme enquiry: ${tab.label}`}>
                      Enquire about this programme
                    </VisitButton>
                    <ButtonLink href="/admissions" variant="secondary">
                      How admissions work
                    </ButtonLink>
                  </div>
                </div>
              ),
            }))}
          />
        </Reveal>
      </section>

      {/* ——— farm to table nutrition ——— */}
      <section className="bg-paper-2 py-section" aria-labelledby="nutrition-title">
        <div className="container">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="photo-frame aspect-[4/3]">
                <img src={NUTRITION.image} alt={NUTRITION.imageAlt} loading="lazy" decoding="async" />
              </div>
            </div>

            <div className="lg:col-span-6">
              <h2 id="nutrition-title" className="section-title">
                {NUTRITION.title}
              </h2>
              <p className="lead mt-4">{NUTRITION.body}</p>

              <ul className="mt-7 space-y-3.5 list-none p-0">
                {NUTRITION.points.map(point => (
                  <li key={point} className="flex gap-3.5 text-sm text-ink-2 leading-relaxed border-t border-rule pt-3.5">
                    <span className="dot" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ——— closing ——— */}
      <section className="container py-section-s" aria-labelledby="programs-close">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-prose">
            <h2 id="programs-close" className="section-title">
              Not sure which programme fits?
            </h2>
            <p className="lead mt-4">
              Tell us your child&rsquo;s age and what they love, and we will point you to the right
              morning.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <VisitButton variant="primary" size="lg" topic="Programme advice">
              Ask the team
            </VisitButton>
            <ButtonLink href="/events" variant="secondary" size="lg">
              Start with a picnic
            </ButtonLink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
