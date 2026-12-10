import Link from 'next/link';
import { Crest } from '@/components/ui/Crest';

export default function NotFound() {
  return (
    <section className="container not-found-section">
      <div className="not-found-mark">
        <Crest size={48} className="text-accent" />
        <span>404</span>
      </div>
      <div className="not-found-copy">
        <p className="eyebrow">Page not found</p>
        <h1 className="page-title mt-3">This path ends here.</h1>
        <p className="mt-5 max-w-[48ch] text-ink-2 leading-relaxed">
          The link may have changed. Explore the living curriculum, plan a visit, or contact the
          Farm School team.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/programs" className="btn btn-primary">Explore curriculum</Link>
          <Link href="/contact" className="btn btn-secondary">Contact the Farm School</Link>
        </div>
      </div>
    </section>
  );
}
