// The Farm School hero video. It is contained within the hero instead of
// remaining behind the lower homepage sections. Horizontal mouse movement
// scrubs the video without flooding the media element with seeks.
'use client';

import { useCallback, useEffect, useRef } from 'react';

// Served from the same origin so the browser does not wait on a third-party
// host, and the poster is the video's own first frame so nothing appears to
// swap once the clip is ready.
const VIDEO_SRC = '/assets/video/hero-scrub-h264.mp4';
const POSTER_SRC = '/assets/video/hero-poster.jpg';
const SENSITIVITY = 0.8;

export function HeroBackground() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const targetRef = useRef(0);
  const seekingRef = useRef(false);

  const seekToTarget = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    seekingRef.current = true;
    video.currentTime = targetRef.current;
  }, []);

  const handleSeeked = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    seekingRef.current = false;
    if (Math.abs(video.currentTime - targetRef.current) > 0.01) {
      seekToTarget();
    }
  }, [seekToTarget]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onLoaded = () => {
      targetRef.current = video.currentTime;
    };
    video.addEventListener('loadedmetadata', onLoaded);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let removeMouse: (() => void) | undefined;

    if (!reduced) {
      let prevX: number | null = null;
      const onMouseMove = (e: MouseEvent) => {
        if (prevX === null) {
          prevX = e.clientX;
          return;
        }
        const delta = e.clientX - prevX;
        prevX = e.clientX;
        if (!Number.isFinite(video.duration) || video.duration <= 0) return;
        const offset = (delta / window.innerWidth) * SENSITIVITY * video.duration;
        const next = Math.min(
          Math.max(targetRef.current + offset, 0),
          video.duration - 0.05
        );
        targetRef.current = next;
        if (!seekingRef.current) seekToTarget();
      };
      window.addEventListener('mousemove', onMouseMove, { passive: true });
      removeMouse = () => window.removeEventListener('mousemove', onMouseMove);
    }

    return () => {
      video.removeEventListener('loadedmetadata', onLoaded);
      removeMouse?.();
    };
  }, [seekToTarget]);

  return (
    <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        style={{ objectPosition: '70% center' }}
        src={VIDEO_SRC}
        poster={POSTER_SRC}
        muted
        playsInline
        preload="auto"
        onSeeked={handleSeeked}
      />
      {/* Scrim — keeps white type legible over any frame of the scrub. */}
      <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(15,23,16,0.82)_0%,rgba(15,23,16,0.55)_45%,rgba(15,23,16,0.30)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[rgba(15,22,17,0.88)]" />
    </div>
  );
}
