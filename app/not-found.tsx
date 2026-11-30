// The Farm School — 404.
import Link from 'next/link';
import { BotanicalRule, Crest } from '@/components/ui/Crest';
import { ButtonLink } from '@/components/ui/Button';
import { VisitButton } from '@/components/ui/VisitButton';

export default function NotFound() {
  return (
    <section className="container pt-[calc(var(--nav-h)+96px)] pb-section">
      <div className="max-w-prose">
        <Crest size={44} className="text-accent" />
        <h1 className="hero-title text-[clamp(2.75rem,5.4vw,4.5rem)] mt-6">
          This path leads nowhere
        </h1>
        <p className="label mt-4">Error 404</p>
        <p className="lead mt-6">
          The page you were looking for has moved with the seasons, or was never planted. The
          homepage, the programmes and the picnic dates are all one click away.
        </p>

        <BotanicalRule className="text-accent mt-9" />

        <div className="flex flex-wrap gap-3 mt-9">
          <ButtonLink href="/" variant="primary" size="lg">
            Back to the homepage
          </ButtonLink>
          <ButtonLink href="/programs" variant="secondary" size="lg">
            See the programmes
          </ButtonLink>
          <VisitButton variant="secondary" size="lg" topic="Campus visit">
            Book a visit
          </VisitButton>
        </div>

        <p className="text-sm text-ink-2 mt-9">
          Or reach us directly on{' '}
          <Link href="/admissions" className="text-link">
            the admissions page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
