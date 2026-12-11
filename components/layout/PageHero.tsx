import Link from 'next/link';
import { Reveal } from '@/components/shared/Reveal';

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  caption?: string;
  action?: { href: string; label: string };
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  caption = 'Illustrative photo',
  action,
}: PageHeroProps) {
  return (
    <section className="container page-hero">
      <Reveal className="page-hero-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-title">{title}</h1>
        <p className="page-hero-description">{description}</p>
        {action && (
          <Link href={action.href} className="btn btn-primary page-hero-action">
            {action.label}
            <span className="btn-arrow" aria-hidden="true">↗</span>
          </Link>
        )}
      </Reveal>
      <Reveal className="page-hero-image-wrap" delay={100}>
        <figure>
          <img className="page-hero-image" src={image} alt={imageAlt} fetchPriority="high" />
          <figcaption className="visual-note">{caption}</figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
