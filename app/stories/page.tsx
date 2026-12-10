import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND_COPY } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';

export const metadata: Metadata = {
  title: 'Stories from the Farm',
  description:
    'Stories and learning notes from The Farm School: real-world questions, projects, people, places and ideas from a living classroom.',
  alternates: { canonical: 'https://thefarmschool.co.in/stories' },
};

const STORY_THEMES = [
  'Questions children explore through soil, seeds and growing food',
  'What farmers, artisans, beekeepers and bakers can teach through their work',
  'Experiments, making and projects inspired by the world around us',
  'Learning about food, animals, nature and community through experience',
];

export default function StoriesPage() {
  return (
    <>
      <header className="container pt-[calc(var(--nav-h)+56px)] pb-12">
        <Reveal className="max-w-4xl">
          <p className="eyebrow">{BRAND_COPY.realWorldLine}</p>
          <h1 className="hero-title mt-4 text-[clamp(2.75rem,5.4vw,4.75rem)]">
            Stories from a living classroom
          </h1>
          <p className="lead mt-6 max-w-[62ch]">
            Learning is something children live. This is where project stories, learner creations,
            community perspectives and updates can be shared as the archive grows.
          </p>
        </Reveal>
      </header>

      <section className="bg-paper-2 text-ink py-section" aria-labelledby="story-themes">
        <div className="container">
          <Reveal className="max-w-prose mb-8">
            <p className="eyebrow">Learning through life</p>
            <h2 id="story-themes" className="section-title mt-3">
              What a Farm School story can follow
            </h2>
          </Reveal>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 list-none p-0 m-0">
            {STORY_THEMES.map((theme, i) => (
              <Reveal key={theme} delay={(i % 2) * 55} as="li" className="card p-6 flex gap-4">
                <span className="figure text-accent">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-ink-2 leading-relaxed">{theme}</span>
              </Reveal>
            ))}
          </ul>
          <p className="field-hint mt-6 max-w-prose">
            Stories and photographs will be published when verified and appropriately approved.
          </p>
        </div>
      </section>

      <section className="container py-section-s">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-prose">
            <p className="eyebrow">Keep exploring</p>
            <h2 className="section-title mt-3">Follow a question into the curriculum</h2>
          </div>
          <Link href="/programs" className="btn btn-primary">
            Explore the curriculum
          </Link>
        </Reveal>
      </section>
    </>
  );
}
