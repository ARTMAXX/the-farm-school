import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND_COPY } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { PageHero } from '@/components/layout/PageHero';

export const metadata: Metadata = {
  title: 'Stories from the Farm',
  description:
    'Project stories, learner creations, community perspectives and updates from The Farm School living classroom.',
  alternates: { canonical: 'https://thefarmschool.co.in/stories' },
};

const STORY_THEMES = [
  {
    title: 'Soil and growing',
    image: '/assets/gallery/planting.jpg?v=2',
    alt: 'Two women planting in an open field while children watch',
  },
  {
    title: 'Food and the harvest',
    image: '/assets/gallery/food-hands.jpg?v=2',
    alt: 'Hands holding a bowl of food at a table outdoors',
  },
  {
    title: 'Animals and rural life',
    image: '/assets/gallery/cow-feeding.jpg?v=2',
    alt: 'A woman feeding a cow in the shed',
  },
  {
    title: 'Making with our hands',
    image: '/assets/curated/artisan.jpg?v=2',
    alt: 'A potter and a visitor working at the wheel in the studio',
  },
];

export default function StoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Stories and learning notes"
        title="Learning is something we live."
        description="A place for project stories, learner creations, community perspectives and updates from a living classroom."
        image="/assets/curated/pottery.jpg?v=2"
        imageAlt="Clay being shaped on a pottery wheel"
        action={{ href: '/programs', label: 'Explore the curriculum' }}
      />

      <section className="container stories-section" aria-labelledby="story-themes">
        <Reveal className="stories-heading">
          <h2 id="story-themes" className="section-title">
            Questions worth following.
          </h2>
          <p className="mt-4 max-w-[52ch] text-ink-2 leading-relaxed">
            Stories can follow the people, places, projects and ideas that connect learning with
            everyday life.
          </p>
        </Reveal>

        <div className="stories-mosaic">
          {STORY_THEMES.map((story, i) => (
            <Reveal
              key={story.title}
              as="figure"
              className={`story-tile story-tile-${i + 1}`}
              delay={(i % 2) * 55}
            >
              <img src={story.image} alt={story.alt} loading="lazy" decoding="async" />
              <figcaption>{story.title}</figcaption>
            </Reveal>
          ))}
        </div>
        <p className="stories-note">
          The photos shown are illustrative. Project stories, learner creations and Farm School
          photographs will be added when verified and approved for publication.
        </p>
      </section>

      <section className="stories-close">
        <div className="container stories-close-inner">
          <Reveal>
            <p className="eyebrow">{BRAND_COPY.realWorldLine}</p>
            <h2 className="section-title mt-3">{BRAND_COPY.closing}</h2>
          </Reveal>
          <Reveal delay={90}>
            <Link href="/contact" className="btn btn-primary">
              Share an enquiry
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
