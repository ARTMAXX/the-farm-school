import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/shared/Reveal';
import { PageHero } from '@/components/layout/PageHero';
import { GalleryBrowser } from '@/components/gallery/GalleryBrowser';

export const metadata: Metadata = {
  title: 'Gallery — Life on the Farm',
  description:
    'Photos from The Farm School: children learning outdoors, field work, animals, craft, cooking and community days on the farm campus near Dehradun.',
  alternates: { canonical: 'https://thefarmschool.co.in/gallery' },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A day on the farm, in pictures."
        description="Field work, animals, craft, cooking and the unhurried hours in between. This is what learning looks like here."
        image="/assets/gallery/outdoor-class.jpg?v=2"
        imageAlt="Children and facilitators seated in a semicircle outdoors during a morning session"
        caption="Photos from The Farm School campus"
        action={{ href: '/campus', label: 'Plan a visit' }}
      />

      <section className="container pb-section-s pt-12 lg:pb-section lg:pt-16" aria-labelledby="gallery-title">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <p className="eyebrow">Photo journal</p>
            <h2 id="gallery-title" className="section-title mt-3">
              What we do, as it happens.
            </h2>
          </div>
          <p className="max-w-[42ch] text-sm leading-relaxed text-ink-2">
            Real moments from sessions, work days, festivals and ordinary afternoons on the
            campus. Tap any photo to see it larger.
          </p>
        </Reveal>

        <GalleryBrowser />
      </section>

      <section className="events-school-band">
        <div className="container events-school-inner">
          <Reveal>
            <p className="eyebrow">See it for yourself</p>
            <h2 className="section-title mt-3">The photographs only go so far.</h2>
          </Reveal>
          <Reveal delay={90} className="flex flex-wrap gap-3">
            <Link href="/campus" className="btn btn-invert">
              Visit the farm
            </Link>
            <Link href="/contact" className="btn btn-invert">
              Ask a question
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
