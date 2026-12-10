// The Farm School — Admissions.
import type { Metadata } from 'next';
import { ADMISSION_STEPS, FAQ, SITE } from '@/lib/content';
import { Reveal } from '@/components/shared/Reveal';
import { Accordion } from '@/components/ui/Accordion';
import { VisitButton } from '@/components/ui/VisitButton';
import { ButtonLink } from '@/components/ui/Button';
import { InquiryForm } from '@/components/admissions/InquiryForm';
import { BotanicalRule } from '@/components/ui/Crest';

export const metadata: Metadata = {
  title: 'Admissions & Campus Visits',
  description:
    'How admissions work at The Farm School: campus visit, family interaction, trial farm morning and enrollment, plus answers to the questions parents ask and a direct enquiry form.',
  alternates: { canonical: 'https://thefarmschool.co.in/admissions' },
};

export default function AdmissionsPage() {
  return (
    <>
      {/* ——— page header ——— */}
      <header className="container pt-[calc(var(--nav-h)+56px)] pb-12">
        <Reveal className="max-w-prose">
          <h1 className="hero-title text-[clamp(2.75rem,5.4vw,4.75rem)]">
            Four steps, and none of them is a form alone
          </h1>
          <p className="lead mt-6">
            Joining The Farm School starts with a morning on the land. We take the time to meet your
            family, watch how your child explores, and make sure the fit is right in both directions.
          </p>
        </Reveal>
      </header>

      {/* ——— four steps ——— */}
      <section className="container pb-section" aria-labelledby="steps-title">
        <Reveal className="max-w-prose mb-10">
          <h2 id="steps-title" className="section-title">
            The path to a place
          </h2>
          <p className="lead mt-4">From first visit to first morning, in four unhurried steps.</p>
        </Reveal>

        <ol className="list-none p-0 m-0 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {ADMISSION_STEPS.map((step, i) => (
            <Reveal
              key={step.n}
              delay={i * 70}
              as="li"
              className="card p-7 flex flex-col gap-3 h-full"
            >
              <span className="figure text-accent">{step.n}</span>
              <h3 className="title-sm">{step.title}</h3>
              <p className="text-sm text-ink-2 leading-relaxed">{step.body}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={120} className="mt-8 flex flex-wrap gap-3">
          <VisitButton variant="primary" size="lg" topic="Campus visit">
            Start with a campus visit
          </VisitButton>
          <ButtonLink href="/programs" variant="secondary" size="lg">
            Compare the programmes
          </ButtonLink>
        </Reveal>
      </section>

      {/* ——— FAQ ——— */}
      <section id="faq" className="bg-paper-2 py-section" aria-labelledby="faq-title">
        <div className="container">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2 id="faq-title" className="section-title">
                  Questions parents ask
                </h2>
                <p className="lead mt-4">
                  The things families raise on every first call, answered before you make it.
                </p>
                <BotanicalRule className="text-accent mt-8" />
              </div>
            </div>

            <div className="lg:col-span-8">
              <Reveal delay={60}>
                <Accordion items={FAQ.map(item => ({ q: item.q, a: item.a }))} initialOpen={0} />
              </Reveal>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ——— split: form + location card ——— */}
      <section className="container py-section" aria-labelledby="contact-title">
        <Reveal className="max-w-prose mb-10">
          <h2 id="contact-title" className="section-title">
            Tell us about your family
          </h2>
          <p className="lead mt-4">
            Send an enquiry and we will reply with visit slots, directions and honest answers about
            whether we are the right fit.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <Reveal className="lg:col-span-7">
            <InquiryForm />
          </Reveal>

          <Reveal delay={80} className="lg:col-span-5">
            <div className="card overflow-hidden">
              <div className="photo-frame aspect-[16/10] rounded-none">
                <img
                  src="/assets/contact/contact-hero.jpg"
                  alt="The Farm School campus entrance near Biharigarh"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-7">
                <p className="label mb-3">Where we are</p>
                <address className="not-italic serif text-[1.35rem] leading-snug">
                  {SITE.address.line1}
                  <br />
                  {SITE.address.line2}
                </address>
                <p className="text-sm text-ink-2 mt-3 leading-relaxed">{SITE.address.route}</p>

                <dl className="mt-6 space-y-3 text-sm border-t border-rule pt-5">
                  <div className="flex gap-3">
                    <dt className="label w-16 shrink-0">Phone</dt>
                    <dd>
                      <a href={`tel:${SITE.phoneTel}`} className="text-link">
                        {SITE.phoneDisplayAlt}
                      </a>
                    </dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="label w-16 shrink-0">Email</dt>
                    <dd>
                      <a href={`mailto:${SITE.email}`} className="text-link break-all">
                        {SITE.email}
                      </a>
                    </dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="label w-16 shrink-0">Visits</dt>
                    <dd className="text-ink-2">By prior appointment only: no walk-ins.</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-3 mt-7">
                  <ButtonLink href={SITE.mapsUrl} variant="secondary" external>
                    Open in Google Maps
                  </ButtonLink>
                  <VisitButton variant="primary" topic="Campus visit">
                    Book a visit
                  </VisitButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
