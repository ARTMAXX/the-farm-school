import type { Metadata } from 'next';
import { SITE } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { ContactEnquiryForm } from '@/components/contact/ContactEnquiryForm';

export const metadata: Metadata = {
  title: 'Contact The Farm School',
  description:
    'Contact The Farm School about farm visits, Farm Club, school collaborations, corporate and community learning.',
  alternates: { canonical: 'https://thefarmschool.co.in/contact' },
};

export default function ContactPage() {
  return (
    <>
      <header className="container pt-[calc(var(--nav-h)+56px)] pb-12">
        <Reveal className="max-w-4xl">
          <p className="eyebrow">Farm visit · Farm Club · Collaboration</p>
          <h1 className="hero-title mt-4 text-[clamp(2.75rem,5.4vw,4.75rem)]">
            Let’s start a conversation
          </h1>
          <p className="lead mt-6 max-w-[62ch]">
            Tell us what you’re interested in, who’s coming and what you’d like to explore. We’ll
            follow up about the next steps and confirm details with you.
          </p>
        </Reveal>
      </header>

      <section className="container pb-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-7">
            <ContactEnquiryForm />
          </Reveal>
          <Reveal className="lg:col-span-5 lg:pl-8" delay={90}>
            <p className="eyebrow">Find the farm</p>
            <h2 className="title-sm mt-3">{SITE.address.line1}</h2>
            <p className="text-ink-2 mt-2">{SITE.address.line2}</p>
            <p className="text-sm text-muted mt-2">{SITE.address.route}</p>
            <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="text-link mt-5">
              Open map and directions <span aria-hidden="true">↗</span>
            </a>
            <div className="border-t border-rule mt-8 pt-6 space-y-3">
              <p className="eyebrow">Direct contact</p>
              <a className="block text-paper hover:underline" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
              <a className="block text-paper hover:underline" href={`tel:${SITE.phoneTel}`}>
                {SITE.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
