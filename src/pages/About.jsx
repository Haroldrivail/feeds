import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { NEWS_CATEGORIES } from '../data/categories';

export default function About() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
      <section className="pb-6">
        <p className="font-serif text-sm italic text-accent">Colophon &amp; Charter</p>
        <h1 className="mt-1 font-serif text-3xl font-bold leading-tight text-ink sm:text-5xl">
          About NewsFeeds
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          NewsFeeds is an independent, distraction-free news reader designed to bring broadsheet clarity to real-time headlines across global desks.
        </p>
      </section>

      <div className="print-double-rule" aria-hidden="true" />

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-0 md:divide-x md:divide-rule">
        <div className="space-y-8 md:col-span-7 md:pr-8">
          <section>
            <h2 className="font-serif text-2xl font-bold text-ink">
              Editorial principles
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              Modern news feeds often bury substance behind algorithmic ranking and visual noise. NewsFeeds presents dispatches in chronological order with transparent source attribution, instant keyword highlighting, and direct links to the publishing newsroom.
            </p>
          </section>

          <section className="border-t border-rule pt-6">
            <h2 className="font-serif text-2xl font-bold text-ink">
              Edition standards
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              <li className="border-l-2 border-accent pl-3.5">
                Chronological front-page dispatch with dedicated Lead Story and Latest Wire columns
              </li>
              <li className="border-l-2 border-rule-control pl-3.5">
                Full-text keyword search with safe inline match highlighting
              </li>
              <li className="border-l-2 border-rule-control pl-3.5">
                Seven specialized desks from Business and Science to Civic Affairs
              </li>
              <li className="border-l-2 border-rule-control pl-3.5">
                System-aware light newsprint and dark ink reading themes
              </li>
            </ul>
          </section>
        </div>

        <aside className="border-t border-rule pt-6 md:col-span-5 md:border-t-0 md:pl-8 md:pt-0">
          <h2 className="border-b-2 border-rule-strong pb-1.5 font-serif text-lg italic font-semibold text-ink">
            Active Desks
          </h2>
          <ul className="divide-y divide-rule text-sm">
            {NEWS_CATEGORIES.map((cat) => (
              <li key={cat.id} className="py-3">
                <Link
                  to={`/topics/${cat.id}`}
                  className="group flex items-center justify-between font-serif text-base font-semibold text-ink transition-colors hover:text-accent"
                >
                  <span>{cat.name}</span>
                  <ArrowRight
                    className="h-4 w-4 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </Link>
                <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                  {cat.description}
                </p>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
