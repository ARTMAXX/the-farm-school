// The Farm School — editorial gallery with category filters and a lightbox.
'use client';

import { useCallback, useEffect, useState } from 'react';
import type { GalleryImage } from '@/lib/content';

const ASPECTS = ['aspect-[4/3]', 'aspect-[3/4]', 'aspect-square', 'aspect-[16/10]'];

export function Gallery({
  images,
  categories,
}: {
  images: GalleryImage[];
  categories: { id: string; label: string }[];
}) {
  const [filter, setFilter] = useState<string>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visible = images.filter(img => filter === 'all' || img.category === filter);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (delta: number) => {
      setOpenIndex(current => {
        if (current === null) return current;
        return (current + delta + visible.length) % visible.length;
      });
    },
    [visible.length]
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [openIndex, close, step]);

  const current = openIndex === null ? null : visible[openIndex];

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter photographs">
        {categories.map(cat => (
          <button
            key={cat.id}
            type="button"
            className="chip"
            aria-pressed={filter === cat.id}
            onClick={() => {
              setFilter(cat.id);
              setOpenIndex(null);
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {visible.map((img, i) => (
          <button
            key={img.src + i}
            type="button"
            onClick={() => setOpenIndex(i)}
            className={`photo-frame group text-left ${ASPECTS[i % ASPECTS.length]} ${
              i % 7 === 0 ? 'col-span-2 row-span-2 aspect-square' : ''
            }`}
            aria-label={`View photograph: ${img.caption}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
            <span className="caption-scrim absolute inset-x-0 bottom-0 z-[2] p-3 sm:p-4 text-paper text-sm font-medium leading-snug opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-short">
              {img.caption}
            </span>
          </button>
        ))}
      </div>

      {current && (
        <div className="fixed inset-0 z-modal bg-backdrop backdrop-blur-[6px] flex items-center justify-center p-4 sm:p-8">
          <button
            type="button"
            className="absolute inset-0 cursor-default"
            aria-label="Close photograph"
            onClick={close}
            tabIndex={-1}
          />
          <figure className="relative max-w-4xl w-full">
            <img
              src={current.src}
              alt={current.alt}
              className="w-full max-h-[74vh] object-contain rounded-card"
            />
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-paper text-sm">
              <span>{current.caption}</span>
              <span className="figure text-paper-soft">
                {((openIndex ?? 0) + 1).toString().padStart(2, '0')} / {visible.length
                  .toString()
                  .padStart(2, '0')}
              </span>
            </figcaption>
          </figure>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
            <button
              type="button"
              className="btn btn-sm bg-transparent text-paper border-onforest-line hover:bg-onforest-soft"
              onClick={() => step(-1)}
            >
              Previous
            </button>
            <button
              type="button"
              className="btn btn-sm bg-transparent text-paper border-onforest-line hover:bg-onforest-soft"
              onClick={() => step(1)}
            >
              Next
            </button>
            <button type="button" className="btn btn-sm btn-ochre" onClick={close}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
