// The Farm School hero copy and primary visitor actions.
'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { BRAND_COPY, HERO } from '@/lib/content';

function useTypewriter(text: string, speed = 38, startDelay = 600) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setDone(false);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayed(text);
      setDone(true);
      return;
    }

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

export function HeroContent() {
  const { displayed, done } = useTypewriter(TYPEWRITER_TEXT);
  const [pillsIn, setPillsIn] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPillsIn(true);
      return;
    }
    const t = setTimeout(() => setPillsIn(true), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="max-w-2xl relative z-10">
      {/* Keep the brand line crisp and readable. */}
      <p
        className="mb-4 text-white/90 text-xs sm:text-sm font-medium tracking-[0.12em]"
        style={{
          lineHeight: 1.4,
        }}
      >
        {BRAND_COPY.manifesto}
      </p>

      {/* Brand line — client-provided copy */}
      <h1 className="text-white font-display text-[clamp(2.5rem,5vw,4.8rem)] leading-[0.98] tracking-[-0.035em] mb-3">
        THE WORLD IS A CLASSROOM.
      </h1>
      <p className="text-white font-display text-[clamp(1.5rem,4vw,2.4rem)] leading-tight mb-5 sm:mb-6">
        {BRAND_COPY.supportingLine}
      </p>

      {/* Intro copy */}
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

      {/* Primary actions */}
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
        <Link
          href="/contact"
          className="inline-flex items-center justify-center text-white bg-transparent border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-white hover:text-black transition-colors duration-200"
        >
          Ask a question
        </Link>
      </div>
    </div>
  );
}
