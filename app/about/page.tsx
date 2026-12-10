// The Farm School — Our Philosophy & Story.
import type { Metadata } from 'next';
import { ABOUT, EDUCATORS, FRAMEWORK } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { VisitButton } from '@/components/ui/VisitButton';
import { ButtonLink } from '@/components/ui/Button';
import { BotanicalRule } from '@/components/ui/Crest';

export const metadata: Metadata = {
  title: 'Our Philosophy & Story',
  description:
    'Why learning belongs outdoors: the story, the people and the head, hand and heart framework behind The Farm School near Dehradun.',
  alternates: { canonical: 'https://thefarmschool.co.in/about' },
};

const FRAMEWORK_MARK: Record<string, string> = {
  head: '01',
  hand: '02',
  heart: '03',
};

export default function AboutPage() {
  return (
    <>
      {/* ——— editorial page header ——— */}
      <header className="container pt-[calc(var(--nav-h)+56px)] pb-12">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
          <div className="lg:col-span-7">
            <h1 className="hero-title text-[clamp(2.75rem,5.4vw,4.75rem)]">{ABOUT.title}</h1>
            <p className="lead mt-6">{ABOUT.lede}</p>
          </div>
          <div className="lg:col-span-5">
            <div className="photo-frame aspect-[4/3]">
              <img src={ABOUT.image} alt={ABOUT.imageAlt} decoding="async" />
            </div>
          </div>
        </Reveal>
      </header>

      {/* ——— the story ——— */}
      <section className="container pb-section" aria-labelledby="story-title">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="photo-frame aspect-[3/4] lg:sticky lg:top-28">
              <img src={ABOUT.founderImage} alt={ABOUT.founderImageAlt} loading="lazy" decoding="async" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 id="story-title" className="section-title">
              Why the outdoors
            </h2>
            <div className="mt-6 space-y-5 prose-measure">
              {ABOUT.story.map(paragraph => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <BotanicalRule className="text-accent mt-10" />

            <div className="flex flex-wrap gap-3 mt-8">
              <VisitButton variant="primary" topic="Campus visit">
                Visit the campus
              </VisitButton>
              <ButtonLink href="/programs" variant="secondary">
                See the curriculum
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ——— pedagogical framework ——— */}
      <section className="bg-paper-2 py-section" aria-labelledby="framework-title">
        <div className="container">
          <Reveal className="max-w-prose mb-10">
            <h2 id="framework-title" className="section-title">
              Head, hand and heart
            </h2>
            <p className="lead mt-4">
              Three things we are trying to grow at once, and none of them can be graded on a sheet.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {FRAMEWORK.map((item, i) => (
              <Reveal key={item.id} delay={i * 80} as="article" className="card card-hover p-7 flex flex-col">
                <span className="figure text-accent">{FRAMEWORK_MARK[item.id]}</span>
                <h3 className="title-sm mt-4">{item.title}</h3>
                <p className="text-sm text-ink-2 mt-3 leading-relaxed">{item.body}</p>
                <ul className="mt-5 space-y-2.5 text-sm text-ink-2 list-none p-0 border-t border-rule pt-5">
                  {item.points.map(point => (
                    <li key={point} className="flex gap-3">
                      <span className="dot" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— educators ——— */}
      <section className="container py-section" aria-labelledby="people-title">
        <Reveal className="max-w-prose mb-10">
          <h2 id="people-title" className="section-title">
            The people who teach here
          </h2>
          <p className="lead mt-4">
            Farmers, artisans, nutritionists and naturalists: every programme is led by someone whose
            life is inside the subject.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {EDUCATORS.map((person, i) => (
            <Reveal key={person.id} delay={(i % 3) * 70} as="article" className="card card-hover overflow-hidden flex flex-col">
              <div className="photo-frame aspect-[4/5] rounded-none">
                <img src={person.image} alt={`${person.name}, ${person.role}`} loading="lazy" decoding="async" />
              </div>
              <div className="p-6 flex flex-col gap-1.5 flex-1">
                <h3 className="title-sm">{person.name}</h3>
                <p className="text-sm font-semibold text-accent">{person.role}</p>
                <p className="figure mt-0.5">{person.location}</p>
                <p className="text-sm text-ink-2 mt-2 leading-relaxed">{person.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ——— closing ——— */}
      <section className="bg-accent text-accent-ink py-section-s" aria-labelledby="about-close">
        <div className="container flex flex-col md:flex-row md:items-end justify-between gap-8">
          <Reveal className="max-w-prose">
            <h2 id="about-close" className="serif text-accent-ink text-[clamp(1.9rem,3.2vw,3rem)] leading-[1.06]">
              Meet us on the land, not on a brochure
            </h2>
            <p className="mt-4 text-accent-ink max-w-[46ch]">
              A campus visit takes a morning and answers most of the questions a website cannot.
            </p>
          </Reveal>
          <Reveal delay={90} className="shrink-0">
            <VisitButton variant="invert" size="lg" topic="Campus visit">
              Book a Campus Visit
            </VisitButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
