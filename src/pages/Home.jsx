import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, RotateCcw, SearchX } from 'lucide-react';
import FeedCard from '../components/FeedCard';
import SkeletonLoader from '../components/SkeletonLoader';
import LoadingIndicator from '../components/LoadingIndicator';
import SearchForm from '../components/SearchForm';
import useInfiniteScroll from '../hooks/useInfiniteScroll';
import { getTopHeadlines, searchNews } from '../utils/api';

function splitFrontPage(articles) {
  if (articles.length === 0) {
    return { lead: null, companion: null, secondary: [], wire: [], archive: [] };
  }
  const lead = articles[0];
  let secondaryCount = 0;
  let wireCount = 0;
  let hasCompanion = false;

  if (articles.length >= 15) {
    secondaryCount = 2;
    hasCompanion = true;
    wireCount = 6;
  } else if (articles.length >= 12) {
    secondaryCount = 2;
    wireCount = 5;
  } else if (articles.length >= 4) {
    secondaryCount = Math.min(2, Math.floor((articles.length - 1) / 2));
    wireCount = Math.min(6, articles.length - 1 - secondaryCount);
  } else {
    secondaryCount = articles.length - 1;
    wireCount = 0;
  }

  const secondaryEnd = 1 + secondaryCount;
  const companion = hasCompanion ? articles[secondaryEnd] : null;
  const wireStart = secondaryEnd + (hasCompanion ? 1 : 0);
  const wireEnd = wireStart + wireCount;

  return {
    lead,
    companion,
    secondary: articles.slice(1, secondaryEnd),
    wire: articles.slice(wireStart, wireEnd),
    archive: articles.slice(wireEnd),
  };
}

function getGridCellClasses(index) {
  const isLgColStart = index % 4 === 0;
  const isLgColEnd = index % 4 === 3;
  const isSmColEnd = index % 2 === 1;

  return [
    'border-b border-rule py-5',
    isSmColEnd ? 'sm:pl-5 sm:pr-0 sm:border-r-0' : 'sm:pr-5 sm:border-r sm:border-rule',
    isLgColStart
      ? 'lg:pl-0 lg:pr-5 lg:border-r lg:border-rule'
      : isLgColEnd
        ? 'lg:pl-5 lg:pr-0 lg:border-r-0'
        : 'lg:px-5 lg:border-r lg:border-rule',
  ].join(' ');
}

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = (searchParams.get('q') || '').trim();

  const [search, setSearch] = useState(urlQuery);
  const [activeQuery, setActiveQuery] = useState(urlQuery);
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState(null);
  const [isDemo, setIsDemo] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const pageSize = 18;
  const searchQueryRef = useRef(urlQuery);

  const fetchTopHeadlines = useCallback(async (page = 1, append = false) => {
    try {
      setError(null);
      if (!append) {
        setIsLoading(true);
      } else {
        setIsLoadingMore(true);
      }

      const data = await getTopHeadlines({ pageSize, page });
      const newArticles = data.articles || [];
      const total = data.totalResults || 0;

      setIsDemo(Boolean(data.isDemo));
      setTotalResults(total);
      setCurrentPage(page);

      if (append) {
        setArticles((prev) => {
          const next = [...prev, ...newArticles];
          setHasMore(newArticles.length === pageSize && next.length < total);
          return next;
        });
      } else {
        setArticles(newArticles);
        setHasMore(newArticles.length === pageSize && newArticles.length < total);
      }
      setActiveQuery('');
    } catch {
      setError('Unable to load latest dispatches right now.');
      setHasMore(false);
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  }, []);

  const executeSearch = useCallback(
    async (query, page = 1, append = false) => {
      const trimmed = query.trim();
      if (!trimmed) {
        searchQueryRef.current = '';
        setCurrentPage(1);
        setHasMore(true);
        fetchTopHeadlines(1, false);
        return;
      }

      try {
        setError(null);
        if (!append) {
          setIsLoading(true);
          setCurrentPage(1);
          setHasMore(true);
        } else {
          setIsLoadingMore(true);
        }

        searchQueryRef.current = trimmed;
        setActiveQuery(trimmed);
        const data = await searchNews(trimmed, { pageSize, page });
        const newArticles = data.articles || [];
        const total = data.totalResults || 0;

        setIsDemo(Boolean(data.isDemo));
        setTotalResults(total);
        setCurrentPage(page);

        if (append) {
          setArticles((prev) => {
            const next = [...prev, ...newArticles];
            setHasMore(newArticles.length === pageSize && next.length < total);
            return next;
          });
        } else {
          setArticles(newArticles);
          setHasMore(newArticles.length === pageSize && newArticles.length < total);
        }
      } catch (err) {
        setError(`Search failed: ${err.message}`);
        setHasMore(false);
      } finally {
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    },
    [fetchTopHeadlines],
  );

  useEffect(() => {
    setSearch(urlQuery);
    searchQueryRef.current = urlQuery;
    if (urlQuery) {
      executeSearch(urlQuery, 1, false);
    } else {
      fetchTopHeadlines(1, false);
    }
  }, [urlQuery, executeSearch, fetchTopHeadlines]);

  const handleSearch = useCallback(
    (query) => {
      const trimmed = query.trim();
      if (trimmed) {
        setSearchParams({ q: trimmed });
      } else {
        setSearchParams({});
      }
    },
    [setSearchParams],
  );

  const loadMore = useCallback(() => {
    if (isLoading || isLoadingMore || !hasMore) return;
    const nextPage = currentPage + 1;
    if (searchQueryRef.current) {
      executeSearch(searchQueryRef.current, nextPage, true);
    } else {
      fetchTopHeadlines(nextPage, true);
    }
  }, [currentPage, executeSearch, fetchTopHeadlines, hasMore, isLoading, isLoadingMore]);

  useInfiniteScroll(loadMore, hasMore, isLoading || isLoadingMore);

  const showFrontPage = !activeQuery && articles.length > 0;
  const { lead, companion, secondary, wire, archive } = showFrontPage
    ? splitFrontPage(articles)
    : { lead: null, companion: null, secondary: [], wire: [], archive: articles };

  return (
    <div className="mx-auto max-w-[85rem] px-4 py-6 sm:px-6 md:py-7 lg:px-8">
      {/* Search results bar when filtering */}
      {activeQuery && (
        <section className="mb-7 flex flex-col justify-between gap-4 border-b border-rule-strong pb-5 lg:flex-row lg:items-end">
          <div>
            <p className="font-serif text-sm italic text-accent">Search Index</p>
            <h2 className="mt-0.5 font-serif text-3xl font-bold leading-tight text-ink">
              Results for “{activeQuery}”
            </h2>
            <p className="mt-1 font-serif text-sm italic text-ink-muted tabular-nums">
              {totalResults.toLocaleString()}{' '}
              {totalResults === 1 ? 'dispatch' : 'dispatches'} found
            </p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center lg:w-auto">
            <div className="w-full sm:w-[22rem]">
              <SearchForm
                search={search}
                setSearch={setSearch}
                handleSearch={handleSearch}
              />
            </div>
            <button
              type="button"
              onClick={() => handleSearch('')}
              className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-none border border-rule-control px-3.5 text-sm font-medium text-ink transition-colors hover:border-rule-strong hover:bg-subtle"
            >
              Front Page
            </button>
          </div>
        </section>
      )}

      {error && (
        <div
          role="alert"
          className="mb-6 flex flex-wrap items-center justify-between gap-4 border-l-2 border-accent bg-subtle px-4 py-3 text-sm text-ink"
        >
          <span className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            {error}
          </span>
          <button
            type="button"
            onClick={() =>
              activeQuery ? executeSearch(activeQuery, 1, false) : fetchTopHeadlines(1, false)
            }
            className="inline-flex min-h-9 items-center gap-1.5 rounded-none border border-rule-control bg-paper px-3 py-1.5 text-xs font-semibold text-ink hover:border-rule-strong hover:bg-surface"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Retry
          </button>
        </div>
      )}

      {isLoading ? (
        <SkeletonLoader type="editorial" count={8} />
      ) : (
        <>
          {articles.length === 0 && (
            <div className="border-t border-b border-rule py-16 text-center">
              <SearchX className="mx-auto h-9 w-9 text-ink-muted" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-2xl font-bold text-ink">
                No matching dispatches
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink-secondary">
                No published entries matched this query. Return to the front page or try another keyword.
              </p>
              <button
                type="button"
                onClick={() => handleSearch('')}
                className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-none bg-accent px-5 py-2 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover"
              >
                Return to Front Page
              </button>
            </div>
          )}

          {/* Asymmetric 6 / 3 / 3 Broadsheet Front Page Fold */}
          {showFrontPage && (
            <section
              aria-label="Front page lead edition"
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-rule"
            >
              {/* Left 6 columns: Dominant Lead Story + Companion Dispatch */}
              {lead && (
                <div className="lg:col-span-6 lg:pr-7">
                  <FeedCard
                    article={lead}
                    highlightText={activeQuery}
                    variant="lead"
                  />
                  {companion && (
                    <div className="mt-6 border-t border-rule pt-5">
                      <FeedCard
                        article={companion}
                        highlightText={activeQuery}
                        variant="companion"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Middle 3 columns: Secondary Stories */}
              {secondary.length > 0 && (
                <div className="border-t border-rule pt-6 lg:col-span-3 lg:border-t-0 lg:px-6 lg:pt-0">
                  <div className="divide-y divide-rule">
                    {secondary.map((article, index) => (
                      <div
                        key={`${article.url}-${index}`}
                        className={index === 0 ? 'pb-6' : index === secondary.length - 1 ? 'pt-6' : 'py-6'}
                      >
                        <FeedCard
                          article={article}
                          highlightText={activeQuery}
                          variant="secondary"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Right 3 columns: Dense text-only Latest Wire */}
              {wire.length > 0 && (
                <aside
                  aria-label="Latest wire"
                  className="border-t border-rule pt-6 lg:col-span-3 lg:border-t-0 lg:pl-6 lg:pt-0"
                >
                  <div className="flex items-baseline justify-between gap-2 border-b-2 border-rule-strong pb-1.5">
                    <h2 className="font-serif text-lg font-bold text-ink">
                      Latest Wire
                    </h2>
                    <span className="font-serif text-xs italic text-ink-muted">
                      {isDemo ? 'Archive' : 'Dispatches'}
                    </span>
                  </div>

                  <div className="divide-y divide-rule">
                    {wire.map((article, index) => (
                      <div key={`${article.url}-${index}`} className="py-3">
                        <FeedCard
                          article={article}
                          highlightText={activeQuery}
                          variant="wire"
                        />
                      </div>
                    ))}
                  </div>
                </aside>
              )}
            </section>
          )}

          {/* Double horizontal print rule separating Front Page fold from archive stream */}
          {showFrontPage && archive.length > 0 && (
            <div className="my-10">
              <div className="print-double-rule" aria-hidden="true" />
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-serif text-xl font-bold text-ink">
                  More from the Edition
                </h2>
                <span className="font-serif text-sm italic text-ink-muted">
                  Chronological Index
                </span>
              </div>
            </div>
          )}

          {/* Clean hairline-divided 4-column print archive stream */}
          {archive.length > 0 && (
            <section
              aria-label={activeQuery ? 'Search results' : 'Edition archive'}
              className="grid grid-cols-1 border-t border-rule sm:grid-cols-2 lg:grid-cols-4"
            >
              {archive.map((article, index) => (
                <div
                  key={`${article.url}-${index}`}
                  className={getGridCellClasses(index)}
                >
                  <FeedCard
                    article={article}
                    highlightText={activeQuery}
                    variant="standard"
                  />
                </div>
              ))}
            </section>
          )}

          {isLoadingMore && <LoadingIndicator size="md" text="Loading more dispatches..." />}

          {articles.length > 0 && !isLoadingMore && (
            <p className="mt-8 pt-4 text-center font-serif text-xs italic text-ink-muted tabular-nums">
              {hasMore
                ? `Showing ${articles.length} of ${totalResults.toLocaleString()} dispatches`
                : `End of edition · ${articles.length} ${articles.length === 1 ? 'dispatch' : 'dispatches'}`}
            </p>
          )}
        </>
      )}
    </div>
  );
}
