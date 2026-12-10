// The Farm School — persistent navigation in the Mainframe hero style:
// wordmark + asterisk left, comma-separated links centre, underlined CTA
// right, animated hamburger and full-screen overlay below md.
// Transparent white over the hero, linen + blur once the page moves.
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SITE } from '@/lib/content';
import { Crest } from '@/components/ui/Crest';

/** Short display labels for the centre cluster (full labels live on the pages). */
const CENTER_NAV: { href: string; label: string }[] = [
  { href: '/programs', label: 'Our Curriculum' },
  { href: '/farm-club', label: 'Farm Club' },
  { href: '/campus', label: 'Visit the Farm' },
  { href: '/collaborate', label: 'Collaborate' },
  { href: '/about', label: 'Our Story' },
  { href: '/stories', label: 'Stories' },
  { href: '/contact', label: 'Contact' },
];

export function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => setMenuOpen(false), [pathname]);

  const tone = scrolled ? 'text-ink' : 'text-white';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-20 transition-colors duration-300 ${
          scrolled ? 'bg-paper border-b border-rule' : 'bg-transparent'
        }`}
      >
        <nav className="flex items-center justify-between px-5 sm:px-8 py-4 sm:py-5">
          {/* Logo */}
          <Link
            href="/"
            aria-label="The Farm School — home"
            className={`flex items-baseline gap-3 shrink-0 ${tone} transition-colors duration-300`}
          >
            <Crest size={26} className="shrink-0 opacity-90" />
            <span
              className="font-display text-[24px] sm:text-[30px] leading-none tracking-tight"
              style={{ letterSpacing: '-0.01em' }}
            >
              The Farm School
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:inline select-none text-[25px] sm:text-[30px] leading-none"
              style={{ letterSpacing: '-0.02em' }}
            >
              ✳︎
            </span>
          </Link>

          {/* Desktop links */}
          <div
            className={`hidden xl:flex items-baseline ${tone} transition-colors duration-300`}
          >
            {CENTER_NAV.map((item, i) => (
              <span key={item.href} className="flex items-baseline">
                <Link
                  href={item.href}
                  className="text-sm 2xl:text-base hover:opacity-60 transition-opacity whitespace-nowrap"
                >
                  {item.label}
                </Link>
                {i < CENTER_NAV.length - 1 && (
                  <span className="text-sm 2xl:text-base select-none">
                    {',\u00A0'}
                  </span>
                )}
              </span>
            ))}
          </div>

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className={`hidden xl:inline-block text-sm 2xl:text-base underline underline-offset-2 hover:opacity-60 transition-opacity ${tone} transition-colors duration-300 whitespace-nowrap`}
          >
            Book an experience
          </Link>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="xl:hidden flex flex-col gap-[5px] p-1 -mr-1"
          >
            <span
              className={`w-6 h-[2px] bg-white transition-all duration-300 ${
                scrolled && !menuOpen ? 'bg-ink' : 'bg-white'
              } ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`}
            />
            <span
              className={`w-6 h-[2px] bg-white transition-all duration-300 ${
                scrolled && !menuOpen ? 'bg-ink' : 'bg-white'
              } ${menuOpen ? 'opacity-0' : 'opacity-100'}`}
            />
            <span
              className={`w-6 h-[2px] bg-white transition-all duration-300 ${
                scrolled && !menuOpen ? 'bg-ink' : 'bg-white'
              } ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-[19] xl:hidden bg-black/90 backdrop-blur-md flex flex-col justify-center px-8 gap-5 sm:gap-6 transition-opacity duration-300 ${
          menuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        {CENTER_NAV.map((item, i) => (
          <Link
            key={item.href}
            href={item.href}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            className="text-white text-[32px] font-medium hover:opacity-60 transition-opacity"
            style={{
              transition: 'opacity 0.3s ease',
              transitionDelay: menuOpen ? `${i * 40}ms` : '0ms',
            }}
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="/contact"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
          className="text-white text-[28px] sm:text-[32px] font-medium underline underline-offset-4 self-start hover:opacity-60 transition-opacity"
        >
          Book an experience
        </Link>
        <a
          href={`mailto:${SITE.email}`}
          tabIndex={menuOpen ? 0 : -1}
          className="text-white/60 text-sm mt-4 underline underline-offset-2 self-start"
        >
          {SITE.email}
        </a>
      </div>
    </>
  );
}
