// The Farm School — parent voices, magazine-style quote slider.
'use client';

import { useState } from 'react';
import { TESTIMONIALS } from '@/lib/content';

export function Voices() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];
  const last = TESTIMONIALS.length - 1;

  const go = (delta: number) =>
    setIndex(i => (i + delta + TESTIMONIALS.length) % TESTIMONIALS.length);

  const initials = current.author
    .replace(/^(mr|ms|mrs|dr)\.?\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0])
    .join('')
    .toUpperCase();

  return (
    <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-start">
      <div className="lg:col-span-4 flex items-center gap-4">
        <div
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-forest text-paper flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <span className="font-semibold tracking-wide text-[1.15rem] sm:text-[1.35rem]">
            {initials}
          </span>
        </div>
        <div>
          <p className="title-sm">{current.author}</p>
          <p className="text-sm text-ink-2 mt-0.5">{current.role}</p>
          <p className="figure mt-1">{current.location}</p>
        </div>
      </div>

      <figure className="lg:col-span-8 m-0" key={index}>
        <blockquote className="serif text-[clamp(1.5rem,2.4vw,2.25rem)] leading-[1.3] text-ink animate-[fade-up_460ms_cubic-bezier(0.22,1,0.36,1)]">
          “{current.quote}”
        </blockquote>

        <figcaption className="mt-8 flex items-center justify-between gap-6 border-t border-rule pt-5">
          <span className="figure">
            {String(index + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
          </span>
          <span className="flex gap-2">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
            >
              Previous
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => go(1)}
              aria-label="Next testimonial"
            >
              Next
            </button>
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
