import { useState } from 'react';
import { ArrowUpRight, Newspaper } from 'lucide-react';

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

function HighlightedText({ text, query }) {
  if (!text) return null;
  const trimmed = query?.trim();
  if (!trimmed) return text;

  const escaped = escapeRegExp(trimmed);
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);
  const lower = trimmed.toLowerCase();

  return parts.map((part, index) =>
    part.toLowerCase() === lower ? (
      <mark
        key={index}
        className="rounded-sm bg-highlight px-1 py-0.5 text-highlight-ink"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export default function FeedCard({
  article,
  highlightText = '',
  variant = 'standard',
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const hasImage = Boolean(article.urlToImage) && !imgFailed;
  const sourceName = article.source?.name || 'Wire Dispatch';
  const formattedDate = formatDate(article.publishedAt);
  const isLead = variant === 'lead';

  if (isLead) {
    return (
      <article className="group grid grid-cols-1 overflow-hidden rounded-md border border-rule bg-surface transition-[border-color] duration-200 ease-[var(--ease-out)] hover:border-rule-control lg:grid-cols-12">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-subtle lg:col-span-7">
          {hasImage ? (
            <img
              src={article.urlToImage}
              alt={article.title}
              decoding="async"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-subtle p-6">
              <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Lead Dispatch
              </span>
              <div className="flex items-center gap-3 text-ink-secondary">
                <Newspaper className="h-7 w-7 text-accent" aria-hidden="true" />
                <span className="font-serif text-xl font-semibold text-ink">
                  {sourceName}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between p-6 lg:col-span-5 lg:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded border border-rule bg-paper px-2 py-0.5 font-mono font-medium uppercase tracking-wide text-accent">
                {sourceName}
              </span>
              {article.category && (
                <span className="font-mono uppercase tracking-wide text-ink-muted">
                  {article.category}
                </span>
              )}
            </div>

            <h2 className="mt-4 font-serif text-2xl font-bold leading-[1.16] text-ink sm:text-3xl">
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent hover:underline underline-offset-4"
              >
                <HighlightedText text={article.title} query={highlightText} />
              </a>
            </h2>

            {article.description && (
              <p className="mt-4 text-base leading-relaxed text-ink-secondary line-clamp-4">
                <HighlightedText text={article.description} query={highlightText} />
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4 text-xs text-ink-muted">
            <div className="flex flex-wrap items-center gap-2 font-mono tabular-nums">
              {formattedDate && <time dateTime={article.publishedAt}>{formattedDate}</time>}
              {article.author && (
                <>
                  <span aria-hidden="true">•</span>
                  <span className="font-sans text-ink-secondary">{article.author}</span>
                </>
              )}
            </div>

            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1 font-sans text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
            >
              <span>Read article</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md border border-rule bg-surface transition-[transform,border-color] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-rule-control">
      {hasImage ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-subtle">
          <img
            src={article.urlToImage}
            alt={article.title}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <div className="flex items-center justify-between border-b border-rule bg-subtle/60 px-5 py-3">
          <span className="font-mono text-xs font-medium uppercase tracking-wide text-accent">
            {sourceName}
          </span>
          {article.category && (
            <span className="font-mono text-xs uppercase tracking-wide text-ink-muted">
              {article.category}
            </span>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        {hasImage && (
          <div className="mb-2.5 flex items-center justify-between gap-2 text-xs">
            <span className="font-mono font-medium uppercase tracking-wide text-accent">
              {sourceName}
            </span>
            {article.category && (
              <span className="font-mono uppercase tracking-wide text-ink-muted">
                {article.category}
              </span>
            )}
          </div>
        )}

        <h2 className="font-serif text-xl font-bold leading-snug text-ink line-clamp-3">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent hover:underline underline-offset-4"
          >
            <HighlightedText text={article.title} query={highlightText} />
          </a>
        </h2>

        {article.description && (
          <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary line-clamp-3">
            <HighlightedText text={article.description} query={highlightText} />
          </p>
        )}

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-2 border-t border-rule pt-3 text-xs text-ink-muted">
            <div className="min-w-0 truncate font-mono tabular-nums">
              {formattedDate && <time dateTime={article.publishedAt}>{formattedDate}</time>}
              {article.author && (
                <span className="ml-2 font-sans text-ink-secondary">· {article.author}</span>
              )}
            </div>
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Read article: ${article.title}`}
              className="inline-flex min-h-8 shrink-0 items-center gap-1 font-sans text-xs font-semibold text-ink transition-colors hover:text-accent"
            >
              <span>Read</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
