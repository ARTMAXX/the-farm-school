import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND_COPY, DEVELOPMENT_AREAS } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';

export const metadata: Metadata = {
  title: 'Our Story & Philosophy',
  description:
    'The Farm School is a Forest School rooted in a farm: an experiential learning ecosystem connecting people with nature, food, animals, farming, artisans and real-world experiences.',
  alternates: { canonical: 'https://thefarmschool.co.in/about' },
};

export default function AboutPage() {
  return (
    <>
      <header className="container pt-[calc(var(--nav-h)+56px)] pb-12">
        <Reveal className="max-w-4xl">
          <p className="eyebrow">{BRAND_COPY.supportingLine}</p>
          <h1 className="hero-title mt-4 text-[clamp(2.75rem,5.4vw,4.75rem)]">
            A Forest School rooted in a farm.
          </h1>
          <p className="lead mt-6 max-w-[64ch]">{BRAND_COPY.shortDescription}</p>
        </Reveal>
      </header>

      <section className="bg-paper-2 text-ink py-section" aria-labelledby="philosophy-title">
        <div className="container">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="eyebrow">{BRAND_COPY.realWorldLine}</p>
              <h2 id="philosophy-title" className="section-title mt-3">
                Learning through real life
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="lead">
                We believe children and people learn best when they experience things first-hand.
                Learning grows through real-life projects, not just textbooks. It continues through
                observation, questions, experiments, making and creating.
              </p>
              <p className="mt-5 text-ink-2">{BRAND_COPY.peopleText}</p>
              <p className="mt-5 font-display text-[clamp(1.35rem,2.4vw,2rem)] leading-snug">
                {BRAND_COPY.manifesto}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container py-section" aria-labelledby="whole-child">
        <Reveal className="max-w-prose mb-10">
          <p className="eyebrow">The heart of our approach</p>
          <h2 id="whole-child" className="section-title mt-3">
            Holistic development
          </h2>
          <p className="lead mt-4">
            Our purpose is to nurture the whole child, not just academic intelligence.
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
        <p className="font-display text-[clamp(1.35rem,2.4vw,2rem)] leading-snug max-w-[38ch] mt-10">
          Curious, confident, compassionate, capable and independent individuals.
        </p>
      </section>

      <section className="bg-paper-2 text-ink py-section-s">
        <div className="container">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow">A way of learning that travels</p>
              <h2 className="section-title mt-3">{BRAND_COPY.finalThought}</h2>
            </div>
            <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
              <Link href="/collaborate" className="btn btn-primary">
                Collaborate
              </Link>
              <Link href="/programs" className="btn btn-secondary">
                Our curriculum
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
