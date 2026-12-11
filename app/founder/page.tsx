import type { Metadata } from 'next';
import Link from 'next/link';
import { FOUNDER } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { PageHero } from '@/components/layout/PageHero';

export const metadata: Metadata = {
  title: 'A Vision Beyond Classrooms',
  description:
    'A message from Richa Aggarwal, founder of The Farm School, on building a community where the curriculum is life itself and everyone has something to teach and something to learn.',
  alternates: { canonical: 'https://thefarmschool.co.in/founder' },
};

const FOUNDER_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: FOUNDER.name,
  jobTitle: 'Founder',
  url: 'https://thefarmschool.co.in/founder',
  worksFor: [
    { '@type': 'Organization', name: 'The Farm School' },
    { '@type': 'Organization', name: 'Phirki Edutainment' },
  ],
};

export default function FounderPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FOUNDER_SCHEMA) }}
      />

      <PageHero
        eyebrow={FOUNDER.eyebrow}
        title={FOUNDER.title}
        description={FOUNDER.heroDescription}
        image={FOUNDER.image}
        imageAlt={FOUNDER.imageAlt}
        caption="Richa Aggarwal, founder of The Farm School"
        action={{ href: '/programs', label: 'Explore the curriculum' }}
      />

      <section className="container founder-letter" aria-labelledby="founder-letter-title">
        <Reveal className="founder-margin">
          <div className="founder-margin-inner">
            <p className="eyebrow">From the founder</p>
            <p className="founder-name">{FOUNDER.name}</p>
            <p className="founder-role">{FOUNDER.role}</p>
            <p className="founder-role">{FOUNDER.roleSecondary}</p>
          </div>
        </Reveal>

        <div className="founder-body">
          <h2 id="founder-letter-title" className="visually-hidden">
            A message from the founder
          </h2>
          {FOUNDER.letter.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 32)} delay={index === 0 ? 0 : 40}>
              <p className={index === 0 ? 'founder-lede' : undefined}>{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="founder-quote on-forest" aria-label="In the founder’s words">
        <div className="container founder-quote-inner">
          <span className="founder-quote-mark" aria-hidden="true">
            “
          </span>
          <Reveal>
            <blockquote>
              <p>{FOUNDER.quote}</p>
              <cite>
                {FOUNDER.name} · {FOUNDER.roleSecondary}
              </cite>
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section className="container founder-continuation" aria-label="The community we are building">
        {FOUNDER.continuation.map((paragraph, index) => (
          <Reveal key={paragraph.slice(0, 32)} delay={index === 0 ? 0 : 40}>
            <p>{paragraph}</p>
          </Reveal>
        ))}

        <Reveal className="founder-signoff" delay={60}>
          <p className="founder-signature">{FOUNDER.name}</p>
          <p className="founder-signature-role">{FOUNDER.role}</p>
          <p className="founder-signature-role">{FOUNDER.roleSecondary}</p>
        </Reveal>
      </section>

      <section className="founder-close on-forest" aria-labelledby="founder-close-title">
        <div className="container founder-close-inner">
          <Reveal>
            <p className="eyebrow">Join the community</p>
            <h2 id="founder-close-title" className="section-title mt-3">
              {FOUNDER.closing}
            </h2>
          </Reveal>
          <Reveal delay={90} className="founder-close-actions">
            <Link href="/programs" className="btn btn-ochre">
              Explore the curriculum
            </Link>
            <Link href="/contact" className="btn btn-outline-light">
              Start a conversation
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
