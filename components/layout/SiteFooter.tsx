// The Farm School — mega editorial footer.
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FOOTER_COLUMNS, LEGAL_LINKS, SITE, wa } from '@/lib/content';
import { Crest } from '@/components/ui/Crest';

export function SiteFooter() {
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');

  const joinDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setNote('Please enter a valid email address.');
      return;
    }
    window.open(
      wa(`Hello! Please add ${email} to The Farm School Community Dispatch.`),
      '_blank',
      'noopener'
    );
    setNote('WhatsApp is open: send the message and you are on the list.');
  };

  return (
    <footer className="on-forest bg-forest text-paper">
      <div className="container pt-section-s pb-10">
        {/* mast statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pb-14 border-b border-rule">
          <div className="lg:col-span-7">
            <Crest size={34} className="text-muted mb-6" />
            <p className="serif text-paper text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.06] max-w-[18ch]">
              A farm is one of our classrooms. The village is another.
            </p>
            <p className="mt-5 text-muted max-w-[46ch] leading-relaxed">
              The world is our curriculum, and it is best learned with your hands in it.
            </p>
          </div>

          <div className="lg:col-span-5">
            <h2 className="title-sm text-paper mb-2">Community dispatch</h2>
            <p className="text-sm text-muted mb-4 max-w-[42ch]">
              Seasonal programmes, picnic dates and notes from the field. Sent when there is something
              worth saying.
            </p>
            <form onSubmit={joinDispatch} noValidate className="flex flex-col sm:flex-row gap-2">
              <label htmlFor="dispatch-email" className="sr-only">
                Email address
              </label>
              <input
                id="dispatch-email"
                type="email"
                className="input flex-1 bg-transparent text-paper border-rule placeholder:text-dim"
                placeholder="you@example.com"
                value={email}
                onChange={e => {
                  setEmail(e.target.value);
                  setNote('');
                }}
                aria-describedby="dispatch-note"
              />
              <button type="submit" className="btn btn-ochre">
                Join the dispatch
              </button>
            </form>
            <p id="dispatch-note" className="field-hint mt-2 text-muted" aria-live="polite">
              {note || 'No spam, no sharing your address.'}
            </p>
          </div>
        </div>

        {/* four columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 py-14">
          <div>
            <h3 className="label text-dim mb-4">Campus & location</h3>
            <address className="not-italic text-sm leading-relaxed text-paper">
              {SITE.address.line1}
              <br />
              {SITE.address.line2}
              <br />
              {SITE.address.route}
            </address>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link mt-4 text-paper border-rule hover:text-ochre"
            >
              Open in Google Maps
            </a>
          </div>

          <div>
            <h3 className="label text-dim mb-4">Programs</h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_COLUMNS[0].links.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-paper hover:text-ochre transition-colors duration-short">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label text-dim mb-4">Quick links</h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_COLUMNS[1].links.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-paper hover:text-ochre transition-colors duration-short">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label text-dim mb-4">Direct contact</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${SITE.email}`} className="text-paper hover:text-ochre transition-colors duration-short break-all">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={`tel:${SITE.phoneTel}`} className="text-paper hover:text-ochre transition-colors duration-short">
                  {SITE.phoneDisplayAlt}
                </a>
              </li>
              <li>
                <a
                  href={wa('Hello The Farm School!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper hover:text-ochre transition-colors duration-short"
                >
                  WhatsApp us
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper hover:text-ochre transition-colors duration-short"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* legal bar */}
        <div className="pt-8 border-t border-rule flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-dim">
          <p>© {new Date().getFullYear()} {SITE.name}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {LEGAL_LINKS.map(link => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-paper transition-colors duration-short">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="max-w-[46ch]">
            {SITE.credits} {SITE.venuePartner}
            <span className="block mt-2 text-sm text-paper-soft">
              Website by{' '}
              <a
                href="https://rahulchandaphotography.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-paper underline decoration-ochre underline-offset-4 hover:text-ochre"
              >
                Rahul Chanda Photography
              </a>
              .
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
