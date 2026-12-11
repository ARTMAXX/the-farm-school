// The Farm School hero background — a still photograph of children playing
// on the farm under sunshine. The video scrub has been removed; the image is
// plain, eager-loaded and gets the same scrims the video had so the white
// hero type stays legible at every width.
'use client';

const HERO_IMAGE_SRC = '/assets/hero/home-hero-v2.jpg?v=2';

export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
    >
      <img
        src={HERO_IMAGE_SRC}
        alt=""
        className="w-full h-full object-cover"
        style={{
          objectPosition: 'center 45%',
          transform: 'scale(1.02)',
        }}
        fetchPriority="high"
        decoding="async"
      />
      {/* Scrim — keeps white type legible over the bright sky and grass while
          letting the sunlight through on the right side. */}
      <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(15,23,16,0.72)_0%,rgba(15,23,16,0.42)_45%,rgba(15,23,16,0.18)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[rgba(15,22,17,0.88)]" />
    </div>
  );
}
