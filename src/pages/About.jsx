import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { NEWS_CATEGORIES } from '../data/categories';

export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 md:py-14">
      <header className="border-b border-rule pb-8">
        <h1 className="font-serif text-3xl font-bold text-ink sm:text-5xl">
          About NewsFeeds
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          NewsFeeds is an independent, distraction-free news reader designed to bring broadsheet clarity to real-time headlines across global desks.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="space-y-6 md:col-span-7">
          <section>
            <h2 className="font-serif text-2xl font-bold text-ink">
              Editorial principles
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              Modern news feeds often bury substance behind algorithmic ranking and visual noise. NewsFeeds presents dispatches in chronological order with transparent source attribution, instant keyword highlighting, and direct links to the publishing newsroom.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-ink">
              Reader capabilities
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
              <li className="border-l-2 border-accent pl-3.5">
                Chronological front-page dispatch with dedicated Lead Story framing
              </li>
              <li className="border-l-2 border-rule-control pl-3.5">
                Full-text keyword search with safe inline match highlighting
              </li>
              <li className="border-l-2 border-rule-control pl-3.5">
                Seven specialized desks from Business and Science to Civic Affairs
              </li>
              <li className="border-l-2 border-rule-control pl-3.5">
                System-aware light paper and dark ink reading themes
              </li>
            </ul>
          </section>
        </div>

        <aside className="rounded-md border border-rule bg-surface p-6 md:col-span-5">
          <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
            Active Desks
          </h2>
          <ul className="mt-4 divide-y divide-rule text-sm">
            {NEWS_CATEGORIES.map((cat) => (
              <li key={cat.id} className="py-2.5">
                <Link
                  to={`/topics/${cat.id}`}
                  className="flex items-center justify-between font-medium text-ink hover:text-accent"
                >
                  <span>{cat.name}</span>
                  <ArrowRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
