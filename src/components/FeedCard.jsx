import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_NAME_MAP } from '../data/categories';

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

function formatWireStamp(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '';
  const day = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
  const time = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC',
  }).format(date);
  return `${day} · ${time}`;
}

function formatRubricCategory(category) {
  if (!category) return 'Dispatch';
  return CATEGORY_NAME_MAP[category.toLowerCase()] || category;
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
        className="rounded-none bg-highlight px-0.5 text-highlight-ink"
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
  const rubricCategory = formatRubricCategory(article.category);
  const formattedDate = formatDate(article.publishedAt);
  const wireStamp = formatWireStamp(article.publishedAt);

  if (variant === 'lead') {
    return (
      <article className="group flex flex-col">
        {hasImage && (
          <figure className="m-0">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden bg-subtle"
              tabIndex={-1}
              aria-hidden="true"
            >
              <img
                src={article.urlToImage}
                alt=""
                decoding="async"
                onError={() => setImgFailed(true)}
                className="block aspect-video w-full rounded-none object-cover transition-opacity duration-200 group-hover:opacity-90"
              />
            </a>
            <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-xs text-ink-muted">
              <span className="font-serif italic text-accent wrap-anywhere">
                {rubricCategory} — {sourceName}
              </span>
              {formattedDate && (
                <time dateTime={article.publishedAt} className="tabular-nums">
                  {formattedDate}
                </time>
              )}
            </figcaption>
          </figure>
        )}

        {!hasImage && (
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 text-xs">
            <span className="font-serif italic text-accent wrap-anywhere">
              {rubricCategory} — {sourceName}
            </span>
            {formattedDate && (
              <time dateTime={article.publishedAt} className="text-ink-muted tabular-nums">
                {formattedDate}
              </time>
            )}
          </div>
        )}

        <h2 className="lead-headline mt-2.5 text-ink">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-accent hover:underline decoration-1 underline-offset-4"
          >
            <HighlightedText text={article.title} query={highlightText} />
          </a>
        </h2>

        {article.description && (
          <p className="mt-3 max-w-[64ch] text-[0.9375rem] leading-[1.58] text-ink-secondary">
            <HighlightedText text={article.description} query={highlightText} />
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-3 text-xs">
          <p className="font-serif italic text-ink-muted wrap-anywhere">
            {article.author ? `By ${article.author}` : sourceName}
            {!hasImage && formattedDate ? ` · ${formattedDate}` : ''}
          </p>

          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-8 items-center gap-1 font-sans text-xs font-semibold text-accent transition-colors hover:text-accent-hover hover:underline underline-offset-4"
          >
            <span>Read dispatch</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </article>
    );
  }

  if (variant === 'secondary') {
    return (
      <article className="group flex flex-col">
        {hasImage && (
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-2.5 block overflow-hidden bg-subtle"
            tabIndex={-1}
            aria-hidden="true"
          >
            <img
              src={article.urlToImage}
              alt=""
              decoding="async"
              onError={() => setImgFailed(true)}
              className="block aspect-[16/10] w-full rounded-none object-cover transition-opacity duration-200 group-hover:opacity-90"
            />
          </a>
        )}

        <p className="font-serif text-[0.8125rem] italic text-accent wrap-anywhere">
          {rubricCategory}
        </p>

        <h3 className="mt-1 font-serif text-[1.1875rem] font-bold leading-[1.22] text-ink wrap-anywhere">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-accent hover:underline decoration-1 underline-offset-4"
          >
            <HighlightedText text={article.title} query={highlightText} />
          </a>
        </h3>

        {article.description && (
          <p className="mt-1.5 text-[0.875rem] leading-[1.52] text-ink-secondary line-clamp-3">
            <HighlightedText text={article.description} query={highlightText} />
          </p>
        )}

        <p className="mt-2.5 font-serif text-xs italic text-ink-muted tabular-nums wrap-anywhere">
          {article.author ? `By ${article.author}` : sourceName}
          {formattedDate && (
            <>
              {' · '}
              <time dateTime={article.publishedAt}>{formattedDate}</time>
            </>
          )}
        </p>
      </article>
    );
  }

  if (variant === 'companion') {
    return (
      <article className="group grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-6">
        <div className="sm:col-span-6">
          <p className="font-serif text-[0.8125rem] italic text-accent wrap-anywhere">
            {rubricCategory} — {sourceName}
          </p>
          <h3 className="mt-1 font-serif text-[1.25rem] font-bold leading-[1.2] text-ink wrap-anywhere">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-accent hover:underline decoration-1 underline-offset-4"
            >
              <HighlightedText text={article.title} query={highlightText} />
            </a>
          </h3>
        </div>

        <div className="flex flex-col justify-between sm:col-span-6">
          {article.description && (
            <p className="text-[0.875rem] leading-[1.52] text-ink-secondary">
              <HighlightedText text={article.description} query={highlightText} />
            </p>
          )}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <p className="font-serif italic tabular-nums wrap-anywhere">
              {article.author ? `By ${article.author}` : sourceName}
              {formattedDate && (
                <>
                  {' · '}
                  <time dateTime={article.publishedAt}>{formattedDate}</time>
                </>
              )}
            </p>
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-8 shrink-0 items-center gap-0.5 font-sans text-xs font-semibold text-accent transition-colors hover:text-accent-hover hover:underline underline-offset-4"
            >
              <span>Read</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'wire') {
    return (
      <article className="group flex flex-col">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs">
          {wireStamp && (
            <time
              dateTime={article.publishedAt}
              className="font-sans font-medium text-ink-muted tabular-nums"
            >
              {wireStamp}
            </time>
          )}
          <span className="font-serif italic text-accent wrap-anywhere">
            {rubricCategory}
          </span>
        </div>

        <h3 className="mt-1 font-serif text-[0.98rem] font-semibold leading-[1.28] text-ink wrap-anywhere">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-accent hover:underline decoration-1 underline-offset-2"
          >
            <HighlightedText text={article.title} query={highlightText} />
          </a>
        </h3>

        <p className="mt-1 font-serif text-xs italic text-ink-muted wrap-anywhere">
          {sourceName}
        </p>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col">
      {hasImage && (
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-3 block overflow-hidden bg-subtle"
          tabIndex={-1}
          aria-hidden="true"
        >
          <img
            src={article.urlToImage}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="block aspect-[16/10] w-full rounded-none object-cover transition-opacity duration-200 group-hover:opacity-90"
          />
        </a>
      )}

      <p className="font-serif text-[0.8125rem] italic text-accent wrap-anywhere">
        {rubricCategory}
        {article.source?.name ? ` · ${sourceName}` : ''}
      </p>

      <h3 className="mt-1.5 font-serif text-[1.15rem] font-bold leading-[1.24] text-ink wrap-anywhere">
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors duration-150 hover:text-accent hover:underline decoration-1 underline-offset-4"
        >
          <HighlightedText text={article.title} query={highlightText} />
        </a>
      </h3>

      {article.description && (
        <p className="mt-2 text-sm leading-[1.52] text-ink-secondary line-clamp-3">
          <HighlightedText text={article.description} query={highlightText} />
        </p>
      )}

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3.5 text-xs text-ink-muted">
        <div className="min-w-0 font-serif italic tabular-nums wrap-anywhere">
          {formattedDate && <time dateTime={article.publishedAt}>{formattedDate}</time>}
          {article.author && <span> · {article.author}</span>}
        </div>
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Read article: ${article.title}`}
          className="inline-flex min-h-8 shrink-0 items-center gap-0.5 font-sans text-xs font-semibold text-ink transition-colors hover:text-accent"
        >
          <span>Read</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
