'use client';

import { useEffect, useMemo, useState } from 'react';
import { GALLERY, GALLERY_CATEGORIES, type GalleryImage } from '@/lib/content';

type CategoryId = (typeof GALLERY_CATEGORIES)[number]['id'];

/** Grid uses a 640px thumbnail; the lightbox loads the full-size photo. */
function thumbSrc(src: string) {
  return src.replace('/assets/gallery/', '/assets/gallery/thumb/');
}

export function GalleryBrowser() {
  const [category, setCategory] = useState<CategoryId>('all');
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo<GalleryImage[]>(
    () =>
      category === 'all'
        ? GALLERY
        : GALLERY.filter((image) => image.category === category),
    [category]
  );

  useEffect(() => setOpen(null), [category]);

  useEffect(() => {
    if (open === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(null);
      } else if (event.key === 'ArrowRight') {
        setOpen((current) => (current === null ? current : (current + 1) % items.length));
      } else if (event.key === 'ArrowLeft') {
        setOpen((current) =>
          current === null ? current : (current - 1 + items.length) % items.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, items.length]);

  const active = open === null ? null : items[open];

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter photos by theme"
      >
        {GALLERY_CATEGORIES.map((filter) => {
          const isActive = category === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setCategory(filter.id)}
              className={`rounded-pill border px-4 py-2 font-mono text-[0.64rem] uppercase tracking-[0.14em] transition-colors duration-short ${
                isActive
                  ? 'border-forest bg-forest text-paper'
                  : 'border-rule bg-paper text-ink-2 hover:border-forest hover:text-forest'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:gap-6">
        {items.map((image, index) => (
          <figure key={image.src} className="mb-4 break-inside-avoid xl:mb-6">
            <button
              type="button"
              onClick={() => setOpen(index)}
              aria-label={`View larger: ${image.caption}`}
              className="group block w-full overflow-hidden rounded-card bg-paper-2 shadow-card transition-shadow duration-short hover:shadow-lift"
            >
              <img
                src={thumbSrc(image.src)}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className="w-full transition-transform duration-long ease-out group-hover:scale-[1.03]"
              />
            </button>
            <figcaption className="mt-2.5 font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.13em] text-muted">
              {image.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {active && open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer: ${active.caption}`}
          className="fixed inset-0 z-modal flex flex-col bg-[rgba(11,17,13,0.95)] backdrop-blur-sm"
        >
          <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-paper">
              {active.caption}
            </span>
            <button
              type="button"
              autoFocus
              onClick={() => setOpen(null)}
              aria-label="Close photo viewer"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-pill border border-onforest-line text-lg text-paper transition-colors duration-short hover:bg-[rgba(255,255,255,0.08)]"
            >
              <span aria-hidden="true">✕</span>
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-16">
            <button
              type="button"
              onClick={() => setOpen((current) => (current === null ? current : (current - 1 + items.length) % items.length))}
              aria-label="Previous photo"
              className="absolute left-2 z-10 grid h-11 w-11 place-items-center rounded-pill border border-onforest-line bg-[rgba(11,17,13,0.55)] text-2xl text-paper transition-colors duration-short hover:bg-[rgba(255,255,255,0.1)] sm:left-5"
            >
              <span aria-hidden="true">‹</span>
            </button>

            <img
              src={active.src}
              alt={active.alt}
              className="max-h-[72vh] w-auto max-w-full rounded-card object-contain shadow-lift"
            />

            <button
              type="button"
              onClick={() => setOpen((current) => (current === null ? current : (current + 1) % items.length))}
              aria-label="Next photo"
              className="absolute right-2 z-10 grid h-11 w-11 place-items-center rounded-pill border border-onforest-line bg-[rgba(11,17,13,0.55)] text-2xl text-paper transition-colors duration-short hover:bg-[rgba(255,255,255,0.1)] sm:right-5"
            >
              <span aria-hidden="true">›</span>
            </button>
          </div>

          <p className="px-6 pb-6 pt-3 text-center font-mono text-[0.62rem] uppercase tracking-[0.14em] text-onforest-soft">
            {active.alt} · {open + 1} / {items.length}
          </p>
        </div>
      )}
    </div>
  );
}
