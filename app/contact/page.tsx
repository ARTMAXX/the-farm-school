import type { Metadata } from 'next';
import { SITE } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { ContactEnquiryForm } from '@/components/contact/ContactEnquiryForm';
import { PageHero } from '@/components/layout/PageHero';

export const metadata: Metadata = {
  title: 'Contact The Farm School',
  description:
    'Contact The Farm School about farm visits, Farm Club, school collaborations, corporate and community learning.',
  alternates: { canonical: 'https://thefarmschool.co.in/contact' },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s make a plan."
        description="Share your group, interests and preferred dates. The Farm School team will follow up to confirm details and next steps."
        image="/assets/curated/community.jpg"
        imageAlt="A small group standing together in an open field at sunset"
        action={{ href: '#enquiry-form', label: 'Make an enquiry' }}
      />

      <section id="enquiry-form" className="container contact-section">
        <Reveal className="contact-form-wrap">
          <h2 className="section-title">Send an enquiry.</h2>
          <p className="mt-4 mb-7 max-w-[52ch] text-ink-2 leading-relaxed">
            Choose what you’re interested in and add any details that will help us respond.
          </p>
          <ContactEnquiryForm />
        </Reveal>

        <Reveal className="contact-details" delay={90}>
          <p className="eyebrow">Find the farm</p>
          <h2>{SITE.address.line1}</h2>
          <p>{SITE.address.line2}</p>
          <p className="contact-route">{SITE.address.route}</p>
          <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="text-link mt-5">
            Open directions <span aria-hidden="true">↗</span>
          </a>

          <div className="contact-direct">
            <p className="eyebrow">Direct contact</p>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
