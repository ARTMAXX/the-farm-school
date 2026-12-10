// The Farm School — Campus & Farm Life.
import type { Metadata } from 'next';
import { CAMPUS_ZONES, GALLERY, GALLERY_CATEGORIES, SAFETY } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { Gallery } from '@/components/ui/Gallery';
import { VisitButton } from '@/components/ui/VisitButton';
import { ButtonLink } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Campus & Farm Life',
  description:
    'Walk the zones of the campus: organic orchards, pottery and weaving shed, animal sanctuary, mud kitchen and open-air pavilions, and see the photographs and safety practices behind a day here.',
  alternates: { canonical: 'https://thefarmschool.co.in/campus' },
};

export default function CampusPage() {
  return (
    <>
      {/* ——— page header ——— */}
      <header className="container pt-[calc(var(--nav-h)+56px)] pb-12">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
          <div className="lg:col-span-7">
            <h1 className="hero-title text-[clamp(2.75rem,5.4vw,4.75rem)]">
              A working farm that happens to teach
            </h1>
            <p className="lead mt-6">
              Five zones, one rhythm. The campus at Banjarewala Grunt Village is not dressed up as a
              classroom. It is a farm that children are trusted to help run.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="photo-frame aspect-[4/3]">
              <img src="/assets/curated/village-farm.jpg" alt="The farm campus at the village edge" decoding="async" />
            </div>
          </div>
        </Reveal>
      </header>

      {/* ——— zone explorer ——— */}
      <section className="container pb-section" aria-labelledby="zones-title">
        <Reveal className="max-w-prose mb-10">
          <h2 id="zones-title" className="section-title">
            Five zones, one farm
          </h2>
          <p className="lead mt-4">
            Every zone has a job, a season and a person who knows it best.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CAMPUS_ZONES.map((zone, i) => (
            <Reveal
              key={zone.id}
              delay={(i % 3) * 70}
              as="article"
              className={`card card-hover overflow-hidden flex flex-col ${i === 0 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
            >
              <div className={`photo-frame rounded-none ${i === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
                <img src={zone.image} alt={zone.name} loading="lazy" decoding="async" />
              </div>
              <div className="p-6 flex flex-col gap-2 flex-1">
                <span className="figure text-accent">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="title-sm">{zone.name}</h3>
                <p className="text-sm text-ink-2 leading-relaxed">{zone.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ——— filtered gallery ——— */}
      <section className="bg-paper-2 py-section" aria-labelledby="gallery-title">
        <div className="container">
          <Reveal className="max-w-prose mb-8">
            <h2 id="gallery-title" className="section-title">
              The campus in photographs
            </h2>
            <p className="lead mt-4">
              Nothing staged: these are mornings from the term, filtered by what you want to see.
            </p>
          </Reveal>

          <Reveal delay={60}>
            <Gallery images={GALLERY} categories={GALLERY_CATEGORIES} />
          </Reveal>
        </div>
      </section>

      {/* ——— safety ——— */}
      <section className="container py-section" aria-labelledby="safety-title">
        <Reveal className="max-w-prose mb-10">
          <h2 id="safety-title" className="section-title">
            Safe enough to be brave in
          </h2>
          <p className="lead mt-4">
            A working farm has tools, animals and weather. We plan for all three so children can take
            real risks with real things, inside clear boundaries.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SAFETY.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 70} as="article" className="card p-6">
              <span className="figure text-accent">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="title-sm mt-3">{item.title}</h3>
              <p className="text-sm text-ink-2 mt-2 leading-relaxed">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ——— closing ——— */}
      <section className="bg-ochre-deep text-paper py-section-s" aria-labelledby="campus-close">
        <div className="container flex flex-col md:flex-row md:items-end justify-between gap-8">
          <Reveal className="max-w-prose">
            <h2 id="campus-close" className="serif text-paper text-[clamp(1.9rem,3.2vw,3rem)] leading-[1.06]">
              The only way to know the campus is to walk it
            </h2>
            <p className="mt-4 text-paper max-w-[46ch]">
              Visits run by prior appointment, so a facilitator can take you through every zone while
              the day is actually happening.
            </p>
          </Reveal>
          <Reveal delay={90} className="flex flex-wrap gap-3 shrink-0">
            <VisitButton variant="invert" size="lg" topic="Campus tour">
              Book a Campus Visit
            </VisitButton>
            <ButtonLink
              href="/events"
              variant="secondary"
              size="lg"
              className="text-paper border-onforest-line hover:bg-onforest-soft"
            >
              Come for a picnic first
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
