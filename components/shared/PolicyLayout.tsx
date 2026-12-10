// The Farm School — shared shell for the four policy pages.
// Field Notebook editorial system: warm paper page and clear display headings,
// single-measure document column.
import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import { BotanicalRule } from '@/components/ui/Crest';
import { SITE } from '@/lib/content';

export interface PolicySection {
  heading: string;
  paragraphs: string[];
}

export function PolicyLayout({
  title,
  intro,
  updated,
  sections,
  children,
}: {
  title: string;
  intro: string;
  slug?: string;
  updated: string;
  sections: PolicySection[];
  children?: ReactNode;
}) {
  return (
    <>
      <header className="container pt-[calc(var(--nav-h)+56px)] pb-10">
        <Reveal className="max-w-prose">
          <h1 className="hero-title text-[clamp(2.5rem,4.6vw,4rem)]">{title}</h1>
          <p className="lead mt-5">{intro}</p>
          <p className="figure mt-6">Last updated {updated}</p>
        </Reveal>
      </header>

      <section className="container pb-section">
        <Reveal className="max-w-[68ch]">
          <article className="card p-7 sm:p-10 space-y-10">
            {sections.map(section => (
              <div key={section.heading}>
                <h2 className="title-sm">{section.heading}</h2>
                <div className="mt-3 space-y-4">
                  {section.paragraphs.map((p, i) => (
                    <p key={i} className="text-sm sm:text-base text-ink-2 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {children}

            <div className="pt-7 border-t border-rule">
              <BotanicalRule className="text-accent mb-5" />
              <p className="text-sm text-ink-2 leading-relaxed">
                Questions about this document? Message us on WhatsApp at{' '}
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  {SITE.phoneDisplayAlt}
                </a>{' '}
                or write to{' '}
                <a href={`mailto:${SITE.email}`} className="text-link">
                  {SITE.email}
                </a>
                .
              </p>
            </div>
          </article>
        </Reveal>
      </section>
    </>
  );
}
