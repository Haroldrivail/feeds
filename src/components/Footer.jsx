import { Link } from 'react-router-dom';
import { Globe, Mail, Newspaper, Rss } from 'lucide-react';
import { NEWS_CATEGORIES } from '../data/categories';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-rule bg-surface text-ink-secondary">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5 text-ink">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-ink text-paper">
                <Newspaper className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-serif text-xl font-bold">NewsFeeds</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-secondary">
              Independent multi-desk news reader built for calm, chronological reading across business, science, technology, and global affairs.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
              Publication
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-ink hover:underline underline-offset-4">
                  Top Stories
                </Link>
              </li>
              <li>
                <Link to="/topics" className="hover:text-ink hover:underline underline-offset-4">
                  All Sections
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-ink hover:underline underline-offset-4">
                  About &amp; Colophon
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-ink hover:underline underline-offset-4">
                  Contact Editorial Desk
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
              Desks
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {NEWS_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/topics/${cat.id}`}
                    className="hover:text-ink hover:underline underline-offset-4"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-rule pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p className="font-mono tabular-nums">
            © {currentYear} NewsFeeds. Independent editorial dispatch.
          </p>
          <div className="flex items-center gap-2">
            <Link
              to="/topics"
              aria-label="Browse global sections"
              className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-md border border-rule bg-paper text-ink-secondary transition hover:border-rule-control hover:text-ink"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/"
              aria-label="Top stories feed"
              className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-md border border-rule bg-paper text-ink-secondary transition hover:border-rule-control hover:text-ink"
            >
              <Rss className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              aria-label="Contact editorial desk"
              className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-md border border-rule bg-paper text-ink-secondary transition hover:border-rule-control hover:text-ink"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
