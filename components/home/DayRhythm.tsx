// The Farm School — "A day at The Farm School" interactive rhythm.
'use client';

import { useState } from 'react';
import { DAY_RHYTHM } from '@/lib/content';

export function DayRhythm() {
  const [active, setActive] = useState(0);
  const item = DAY_RHYTHM[active];

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-4 border-t md:border-t-0 border-rule">
        {DAY_RHYTHM.map((step, i) => {
          const selected = i === active;
          return (
            <button
              key={step.time}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={selected}
              className={`text-left px-0 md:px-6 py-5 border-b md:border-b-0 md:border-l border-rule first:md:border-l-0 transition-colors duration-short ${
                selected ? 'bg-paper-3' : 'hover:bg-paper-2'
              }`}
            >
              <span className={`figure block ${selected ? 'text-accent' : ''}`}>{step.time}</span>
              <span
                className={`title-sm block mt-1 ${selected ? 'text-accent' : ''}`}
              >
                {step.title}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid md:grid-cols-12 gap-6 md:gap-10 items-start mt-8 md:mt-12">
        <div className="md:col-span-7 photo-frame aspect-[16/9]" key={`media-${active}`}>
          <img
            src={item.image}
            alt={item.title}
            loading="eager"
            decoding="async"
            className="animate-[fade-up_460ms_cubic-bezier(0.22,1,0.36,1)]"
          />
        </div>
        <div className="md:col-span-5" key={`copy-${active}`}>
          <p className="lead animate-[fade-up_460ms_cubic-bezier(0.22,1,0.36,1)]">{item.body}</p>
          <p className="figure mt-5">
            {String(active + 1).padStart(2, '0')} / {String(DAY_RHYTHM.length).padStart(2, '0')}
          </p>
        </div>
      </div>
    </div>
  );
}
