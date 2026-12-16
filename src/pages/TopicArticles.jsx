import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ChevronRight, RotateCcw, SearchX } from 'lucide-react';
import FeedCard from '../components/FeedCard';
import SkeletonLoader from '../components/SkeletonLoader';
import SearchForm from '../components/SearchForm';
import LoadingIndicator from '../components/LoadingIndicator';
import useInfiniteScroll from '../hooks/useInfiniteScroll';
import { CATEGORY_NAME_MAP } from '../data/categories';
import { getNewsByCategory, searchNews } from '../utils/api';

export default function TopicArticles() {
  const { topicId } = useParams();
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const pageSize = 18;
  const searchQueryRef = useRef('');

  const sectionLabel = CATEGORY_NAME_MAP[topicId] || topicId;

  const fetchCategoryArticles = useCallback(
    async (page = 1, append = false) => {
      try {
        if (!append) {
          setIsLoading(true);
        } else {
          setIsLoadingMore(true);
        }
        setError(null);

        const data = await getNewsByCategory(topicId, { pageSize, page });
        const newArticles = data.articles || [];
        const total = data.totalResults || 0;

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
      } catch (err) {
        setError(`Failed to load ${sectionLabel} dispatches: ${err.message}`);
        setHasMore(false);
      } finally {
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    },
    [sectionLabel, topicId],
  );

  useEffect(() => {
    if (topicId) {
      searchQueryRef.current = '';
      setCurrentPage(1);
      setHasMore(true);
      setSearch('');
      setActiveQuery('');
      fetchCategoryArticles(1, false);
    }
  }, [topicId, fetchCategoryArticles]);

  const handleSearch = useCallback(
    async (query, page = 1, append = false) => {
      const trimmed = query.trim();
      if (!trimmed) {
        searchQueryRef.current = '';
        setCurrentPage(1);
        setHasMore(true);
        fetchCategoryArticles(1, false);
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
        const data = await searchNews(trimmed, {
          category: topicId,
          pageSize,
          page,
        });
        const newArticles = data.articles || [];
        const total = data.totalResults || 0;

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
    [fetchCategoryArticles, topicId],
  );

  const loadMore = useCallback(() => {
    if (isLoading || isLoadingMore || !hasMore) return;
    const nextPage = currentPage + 1;
    if (searchQueryRef.current) {
      handleSearch(searchQueryRef.current, nextPage, true);
    } else {
      fetchCategoryArticles(nextPage, true);
    }
  }, [currentPage, fetchCategoryArticles, handleSearch, hasMore, isLoading, isLoadingMore]);

  useInfiniteScroll(loadMore, hasMore, isLoading || isLoadingMore);

  const showLead = !activeQuery && articles.length > 0;
  const leadArticle = showLead ? articles[0] : null;
  const gridArticles = showLead ? articles.slice(1) : articles;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-10">
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-ink-muted">
        <Link to="/" className="hover:text-ink hover:underline underline-offset-4">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link to="/topics" className="hover:text-ink hover:underline underline-offset-4">
          Topics
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-ink" aria-current="page">
          {sectionLabel}
        </span>
      </nav>

      <section className="flex flex-col justify-between gap-5 border-b border-rule pb-6 lg:flex-row lg:items-end">
        <div>
          <h1 className="font-serif text-3xl font-bold leading-tight text-ink sm:text-4xl">
            {activeQuery ? `${sectionLabel}: “${activeQuery}”` : `${sectionLabel} Desk`}
          </h1>
          <p className="mt-1.5 font-mono text-xs text-ink-secondary tabular-nums">
            {totalResults > 0
              ? `${totalResults.toLocaleString()} ${totalResults === 1 ? 'dispatch' : 'dispatches'} available`
              : `Coverage from the ${sectionLabel.toLowerCase()} desk`}
          </p>
        </div>

        <div className="w-full lg:w-[26rem]">
          <SearchForm
            search={search}
            setSearch={setSearch}
            handleSearch={(q) => handleSearch(q, 1, false)}
            placeholder={`Search in ${sectionLabel.toLowerCase()}...`}
          />
        </div>
      </section>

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
              onClick={() => fetchCategoryArticles(1, false)}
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
                  {activeQuery
                    ? `No results for “${activeQuery}”`
                    : `No dispatches in ${sectionLabel}`}
                </h2>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {activeQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearch('');
                        searchQueryRef.current = '';
                        fetchCategoryArticles(1, false);
                      }}
                      className="inline-flex min-h-10 items-center rounded-md bg-accent px-4 py-2 text-sm font-semibold text-on-accent hover:bg-accent-hover"
                    >
                      Show all {sectionLabel} news
                    </button>
                  )}
                  <Link
                    to="/topics"
                    className="inline-flex min-h-10 items-center gap-2 rounded-md border border-rule-control bg-paper px-4 py-2 text-sm font-medium text-ink hover:bg-subtle"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Browse other sections
                  </Link>
                </div>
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
              <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-rule pt-6 sm:flex-row">
                <p className="font-mono text-xs text-ink-muted tabular-nums">
                  {hasMore
                    ? `Showing ${articles.length} of ${totalResults.toLocaleString()} dispatches`
                    : `Showing all ${articles.length} ${articles.length === 1 ? 'dispatch' : 'dispatches'}`}
                </p>
                <Link
                  to="/topics"
                  className="inline-flex min-h-10 items-center gap-2 rounded-md border border-rule-control bg-surface px-4 py-2 text-sm font-medium text-ink transition hover:bg-subtle"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Browse other sections
                </Link>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
