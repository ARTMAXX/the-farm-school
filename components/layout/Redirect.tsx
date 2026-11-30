// The Farm School — client-side redirect for retired URLs.
// The site is a static export, so server redirects are unavailable; this sends
// visitors (and link equity) from the old IA to the nearest new page.
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { BotanicalRule, Crest } from '@/components/ui/Crest';

export function Redirect({ to, label }: { to: string; label: string }) {
  const router = useRouter();

  useEffect(() => {
    const timer = window.setTimeout(() => router.replace(to), 400);
    return () => window.clearTimeout(timer);
  }, [to, router]);

  return (
    <section className="container pt-[calc(var(--nav-h)+96px)] pb-section">
      <div className="max-w-prose">
        <Crest size={40} className="text-accent" />
        <h1 className="hero-title text-[clamp(2.5rem,5vw,4rem)] mt-6">{label}</h1>
        <p className="lead mt-6">This page has moved. Sending you to the right place now.</p>
        <BotanicalRule className="text-accent mt-8" />
        <p className="mt-8">
          <a href={to} className="btn btn-primary">
            Continue to {label}
          </a>
        </p>
      </div>
    </section>
  );
}
