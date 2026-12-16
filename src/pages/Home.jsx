import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, RotateCcw, SearchX } from 'lucide-react';
import FeedCard from '../components/FeedCard';
import SkeletonLoader from '../components/SkeletonLoader';
import LoadingIndicator from '../components/LoadingIndicator';
import SearchForm from '../components/SearchForm';
import useInfiniteScroll from '../hooks/useInfiniteScroll';
import { getTopHeadlines, searchNews } from '../utils/api';

export default function Home() {
  const [search, setSearch] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState(null);
  const [isDemo, setIsDemo] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const pageSize = 12;
  const searchQueryRef = useRef('');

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

  useEffect(() => {
    fetchTopHeadlines(1, false);
  }, [fetchTopHeadlines]);

  const handleSearch = useCallback(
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

  const loadMore = useCallback(() => {
    if (isLoading || isLoadingMore || !hasMore) return;
    const nextPage = currentPage + 1;
    if (searchQueryRef.current) {
      handleSearch(searchQueryRef.current, nextPage, true);
    } else {
      fetchTopHeadlines(nextPage, true);
    }
  }, [currentPage, fetchTopHeadlines, handleSearch, hasMore, isLoading, isLoadingMore]);

  useInfiniteScroll(loadMore, hasMore, isLoading || isLoadingMore);

  const showLeadLayout = !activeQuery && articles.length > 0;
  const leadArticle = showLeadLayout ? articles[0] : null;
  const gridArticles = showLeadLayout ? articles.slice(1) : articles;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-10">
      {/* Compact editorial masthead & integrated search */}
      <section className="flex flex-col justify-between gap-5 border-b border-rule pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-serif text-3xl font-bold leading-tight text-ink sm:text-4xl">
              {activeQuery ? `Results for “${activeQuery}”` : 'Top Stories'}
            </h1>
            {isDemo && (
              <span className="rounded border border-rule bg-subtle px-2 py-0.5 font-mono text-xs text-ink-secondary">
                Archive edition
              </span>
            )}
          </div>
          <p className="mt-1.5 text-sm text-ink-secondary">
            {activeQuery
              ? `${totalResults.toLocaleString()} matching ${totalResults === 1 ? 'dispatch' : 'dispatches'}`
              : 'Chronological dispatches from global technology, markets, science, and civic desks.'}
          </p>
        </div>

        <div className="w-full lg:w-[26rem]">
          <SearchForm
            search={search}
            setSearch={setSearch}
            handleSearch={(q) => handleSearch(q, 1, false)}
          />
        </div>
      </section>

      {/* Main Feed */}
      <section className="mt-8">
        {error && (
          <div
            role="alert"
            className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-md border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-ink"
          >
            <span className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              {error}
            </span>
            <button
              type="button"
              onClick={() =>
                activeQuery ? handleSearch(activeQuery, 1, false) : fetchTopHeadlines(1, false)
              }
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-rule-control bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:bg-subtle"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Retry
            </button>
          </div>
        )}

        {isLoading ? (
          <SkeletonLoader type="editorial" count={7} />
        ) : (
          <>
            {articles.length === 0 && (
              <div className="rounded-md border border-rule bg-surface px-6 py-14 text-center">
                <SearchX className="mx-auto h-10 w-10 text-ink-muted" aria-hidden="true" />
                <h2 className="mt-4 font-serif text-2xl font-bold text-ink">
                  No matching dispatches
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-ink-secondary">
                  Try broader keywords or return to the full front-page edition.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    searchQueryRef.current = '';
                    fetchTopHeadlines(1, false);
                  }}
                  className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-on-accent transition hover:bg-accent-hover"
                >
                  Show Top Stories
                </button>
              </div>
            )}

            {leadArticle && (
              <div className="mb-8">
                <FeedCard article={leadArticle} highlightText={activeQuery} variant="lead" />
              </div>
            )}

            {gridArticles.length > 0 && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {gridArticles.map((article, index) => (
                  <FeedCard
                    key={`${article.url}-${index}`}
                    article={article}
                    highlightText={activeQuery}
                    variant="standard"
                  />
                ))}
              </div>
            )}

            {isLoadingMore && <LoadingIndicator size="md" text="Loading more dispatches..." />}

            {articles.length > 0 && !isLoadingMore && (
              <p className="mt-10 border-t border-rule pt-6 text-center font-mono text-xs text-ink-muted tabular-nums">
                {hasMore
                  ? `Showing ${articles.length} of ${totalResults.toLocaleString()} dispatches — scroll to load more`
                  : `End of edition · ${articles.length} ${articles.length === 1 ? 'dispatch' : 'dispatches'}`}
              </p>
            )}
          </>
        )}
      </section>
    </div>
  );
}
