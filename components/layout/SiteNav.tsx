// The Farm School — persistent editorial navigation.
// Transparent over the hero, linen + blur once the page moves. Full-screen
// editorial overlay on mobile with staggered links and direct contact details.
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV, SITE, wa } from '@/lib/content';
import { Crest } from '@/components/ui/Crest';
import { useVisit } from './VisitModal';

export function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { open } = useVisit();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-nav transition-[background-color,box-shadow,border-color] duration-long ${
          scrolled
            ? 'bg-paper-blur backdrop-blur-[12px] border-b border-rule'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="container flex items-center justify-between gap-4 h-nav">
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group"
            aria-label="The Farm School home"
          >
            <Crest size={30} className="text-accent transition-transform duration-long group-hover:rotate-[8deg]" />
            <span className="serif text-[1.3rem] sm:text-[1.45rem] leading-none whitespace-nowrap">
              The Farm School
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden xl:flex items-center gap-3 xl:gap-4 2xl:gap-8">
            {NAV.map(item => {
              const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link whitespace-nowrap"
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href={wa('Hello The Farm School! I have a question about your programmes.')}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:grid place-items-center w-10 h-10 rounded-pill border border-rule text-accent hover:bg-accent-soft transition-colors duration-short"
              aria-label="Message The Farm School on WhatsApp"
            >
              <WhatsAppGlyph />
            </a>
            <button
              type="button"
              className="btn btn-primary btn-sm hidden sm:inline-flex"
              onClick={() => open('Campus visit')}
            >
              Book a Campus Visit
            </button>
            <button
              type="button"
              className="xl:hidden grid place-items-center w-10 h-10 rounded-pill border border-rule text-ink"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(v => !v)}
            >
              <span className="relative block w-4 h-3">
                <span
                  className={`absolute left-0 top-0 w-4 h-px bg-ink transition-transform duration-short ${
                    menuOpen ? 'translate-y-[6px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 bottom-0 w-4 h-px bg-ink transition-transform duration-short ${
                    menuOpen ? 'translate-y-[-6px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* full-screen editorial overlay */}
      <div
        className={`fixed inset-0 z-[350] bg-paper transition-opacity duration-long xl:hidden ${
          menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="container h-nav flex items-center justify-between">
          <span className="serif text-[1.45rem] leading-none">The Farm School</span>
          <button
            type="button"
            className="grid place-items-center w-10 h-10 rounded-pill border border-rule"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
          </button>
        </div>

        <nav
          aria-label="Mobile"
          className="container pt-6 flex flex-col"
          style={{ visibility: menuOpen ? 'visible' : 'hidden' }}
        >
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="serif text-[clamp(2rem,9vw,2.75rem)] leading-[1.15] py-2 border-b border-rule"
              style={{
                transitionDelay: menuOpen ? `${90 + i * 55}ms` : '0ms',
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'none' : 'translateY(14px)',
                transitionProperty: 'opacity, transform',
                transitionDuration: '420ms',
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {item.label}
            </Link>
          ))}

          <div
            className="mt-8 space-y-1 text-sm text-ink-2"
            style={{
              transitionDelay: menuOpen ? '420ms' : '0ms',
              opacity: menuOpen ? 1 : 0,
              transitionProperty: 'opacity',
              transitionDuration: '420ms',
            }}
          >
            <p>{SITE.address.line1}, {SITE.address.line2}</p>
            <p>{SITE.address.route}</p>
            <p className="pt-2">
              <a href={`tel:${SITE.phoneTel}`} className="text-link">
                {SITE.phoneDisplayAlt}
              </a>
            </p>
            <p>
              <a href={`mailto:${SITE.email}`} className="text-link">
                {SITE.email}
              </a>
            </p>
          </div>

          <button
            type="button"
            className="btn btn-primary mt-7 self-start"
            onClick={() => {
              setMenuOpen(false);
              open('Campus visit');
            }}
          >
            Book a Campus Visit
          </button>
        </nav>
      </div>
    </>
  );
}

function WhatsAppGlyph() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}
