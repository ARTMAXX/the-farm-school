'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { NAV } from '@/lib/content';
import { Crest } from '@/components/ui/Crest';

const LINKS = NAV.filter((item) => item.href !== '/');

export function SiteNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <header className="fixed inset-x-0 top-3 z-[300] px-3 sm:px-5">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-[68px] max-w-[1360px] items-center justify-between gap-5 rounded-full border border-rule bg-paper-blur px-4 shadow-lift backdrop-blur-md sm:px-6"
        >
          <Link
            href="/"
            aria-label="The Farm School home"
            className="flex shrink-0 items-center gap-2.5 text-ink"
          >
            <Crest size={24} className="text-accent" />
            <span className="font-display text-[19px] font-semibold tracking-tight sm:text-[22px]">
              The Farm School
            </span>
          </Link>

          <div className="hidden items-center gap-3 lg:flex xl:gap-5">
            {LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
                className="nav-link whitespace-nowrap text-[12px] xl:text-[13px]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <Link
            href="/contact"
            className="btn btn-primary hidden shrink-0 px-5 py-3 text-[13px] lg:inline-flex"
          >
            Enquire
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink transition-colors duration-300 hover:bg-accent-soft lg:hidden"
          >
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                  menuOpen ? 'translate-y-[7px] rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-[1.5px] w-5 bg-current transition-opacity duration-200 ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 top-[14px] h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                  menuOpen ? '-translate-y-[7px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[299] flex flex-col justify-center bg-paper px-7 transition-[opacity,visibility] duration-300 lg:hidden sm:px-12 ${
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <p className="mb-8 font-mono text-xs uppercase tracking-[0.16em] text-muted">
          The Farm School
        </p>
        <div className="flex flex-col items-start gap-4">
          {LINKS.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              tabIndex={menuOpen ? 0 : -1}
              aria-current={pathname === item.href ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
              className="font-display text-[clamp(2rem,7vw,3rem)] leading-[1.05] tracking-tight text-ink transition-[opacity,transform] duration-300 hover:text-accent"
              style={{
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateY(0)' : 'translateY(12px)',
                transitionDelay: menuOpen ? `${index * 35}ms` : '0ms',
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <Link
          href="/contact"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
          className="btn btn-primary mt-9 w-fit"
        >
          Enquire
        </Link>
      </div>
    </>
  );
}
