import { Link } from 'react-router-dom';
import { Globe, Mail, Rss } from 'lucide-react';
import { NEWS_CATEGORIES } from '../data/categories';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-12 bg-paper text-ink-secondary">
      <div className="mx-auto max-w-[85rem] px-4 pb-10 sm:px-6 lg:px-8">
        <div className="print-double-rule" aria-hidden="true" />

        <div className="grid grid-cols-1 gap-8 py-10 md:grid-cols-12 md:gap-0 md:divide-x md:divide-rule">
          <div className="md:col-span-5 md:pr-8">
            <Link
              to="/"
              className="inline-block font-serif text-3xl font-bold text-ink transition-opacity hover:opacity-80"
            >
              NewsFeeds
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-secondary">
              Independent multi-desk news reader arranged chronologically across global markets, science, technology, health, and civic affairs.
            </p>
          </div>

          <div className="md:col-span-3 md:px-8">
            <h2 className="font-serif text-sm italic font-semibold text-ink">
              Publication
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-accent hover:underline underline-offset-4">
                  Front Page
                </Link>
              </li>
              <li>
                <Link to="/topics" className="hover:text-accent hover:underline underline-offset-4">
                  Sections &amp; Topics
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-accent hover:underline underline-offset-4">
                  About &amp; Colophon
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-accent hover:underline underline-offset-4">
                  Contact the Desk
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 md:pl-8">
            <h2 className="font-serif text-sm italic font-semibold text-ink">
              Editorial Desks
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {NEWS_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/topics/${cat.id}`}
                    className="hover:text-accent hover:underline underline-offset-4"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-rule pt-5 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p className="font-serif italic tabular-nums">
            © {currentYear} NewsFeeds · Independent Global Dispatch.
          </p>

          <div className="flex items-center gap-2">
            <Link
              to="/topics"
              aria-label="Browse global desks"
              title="Browse desks"
              className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-none border border-rule text-ink-secondary transition-colors hover:border-rule-strong hover:text-ink"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/"
              aria-label="Front page headlines"
              title="Front page"
              className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-none border border-rule text-ink-secondary transition-colors hover:border-rule-strong hover:text-ink"
            >
              <Rss className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              aria-label="Contact editorial desk"
              title="Contact desk"
              className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-none border border-rule text-ink-secondary transition-colors hover:border-rule-strong hover:text-ink"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
