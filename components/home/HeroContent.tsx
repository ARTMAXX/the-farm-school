// The Farm School — hero copy block: blurred intro label, typewriter line and
// action pills. Structure follows the Mainframe hero spec; every word and
// destination comes from the client brief and lib/content.
'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { BRAND_COPY, HERO, SITE } from '@/lib/content';

function useTypewriter(text: string, speed = 38, startDelay = 600) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setDone(false);
    let i = 0;
    let interval: ReturnType<typeof setInterval> | undefined;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [text, speed, startDelay]);

  return { displayed, done };
}

const TYPEWRITER_TEXT = HERO.description;

const PILLS: { label: string; href: string }[] = [
  { label: 'Explore the Farm', href: '/campus' },
  { label: 'Bring Farm School to Your School', href: '/collaborate' },
  { label: 'Book Sunday School', href: '/farm-club' },
];

function CopyIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <rect x="3.5" y="3.5" width="7" height="7" rx="1" />
      <path d="M8.5 3.5V2.5a1 1 0 0 0-1-1h-5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h1" />
    </svg>
  );
}

export function HeroContent() {
  const { displayed, done } = useTypewriter(TYPEWRITER_TEXT);
  const [pillsIn, setPillsIn] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setPillsIn(true), 400);
    return () => clearTimeout(t);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable — ignore */
    }
  };

  return (
    <div className="max-w-2xl relative z-10">
      {/* 1 — blurred intro label */}
      <p
        aria-hidden="true"
        className="pointer-events-none select-none mb-5 sm:mb-6 text-white"
        style={{
          fontSize: 'clamp(18px, 4vw, 26px)',
          lineHeight: 1.3,
          fontWeight: 400,
          filter: 'blur(4px)',
        }}
      >
        {BRAND_COPY.manifesto}
        <br />
        {BRAND_COPY.realWorldLine}
      </p>

      {/* Brand line — client-provided copy */}
      <h1 className="text-white font-display text-[clamp(2.5rem,5vw,4.8rem)] leading-[0.98] tracking-[-0.035em] mb-3">
        THE WORLD IS A CLASSROOM.
      </h1>
      <p className="text-white font-display text-[clamp(1.5rem,4vw,2.4rem)] leading-tight mb-5 sm:mb-6">
        {BRAND_COPY.supportingLine}
      </p>

      {/* 2 — typewriter */}
      <p
        className="text-white mb-5 sm:mb-6"
        style={{
          fontSize: 'clamp(18px, 4vw, 26px)',
          lineHeight: 1.35,
          fontWeight: 400,
          minHeight: '54px',
        }}
      >
        <span className="block text-white/85 text-[0.78em] mb-2">{BRAND_COPY.positioning}</span>
        {displayed}
        {!done && (
          <span
            className="inline-block w-[2px] h-[1.1em] bg-white align-middle ml-[2px] animate-[blink_1s_step-end_infinite]"
            aria-hidden="true"
          />
        )}
      </p>

      {/* 3 — action pills */}
      <div
        className="flex flex-wrap gap-y-1"
        style={{
          opacity: pillsIn ? 1 : 0,
          transform: pillsIn ? 'translateY(0)' : 'translateY(8px)',
          transition: 'opacity 0.4s ease, transform 0.4s ease',
        }}
      >
        {PILLS.map((pill) => (
          <Link
            key={pill.label}
            href={pill.href}
            className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200"
          >
            {pill.label}
          </Link>
        ))}

        <button
          type="button"
          onClick={copyEmail}
          aria-label={`Copy email address ${SITE.email}`}
          className="inline-flex items-center justify-center gap-2 sm:gap-3 text-white bg-transparent border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-white hover:text-black transition-colors duration-200"
        >
          <span>
            Reach us: <span className="underline underline-offset-1">{SITE.email}</span>
            {copied && <span className="ml-2 text-[11px] uppercase tracking-wide">copied</span>}
          </span>
          <CopyIcon />
        </button>
      </div>
    </div>
  );
}
