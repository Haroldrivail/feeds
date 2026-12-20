import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, RotateCcw } from 'lucide-react';
import { getNewsByCategory } from '../utils/api';
import { NEWS_CATEGORIES } from '../data/categories';
import SkeletonLoader from '../components/SkeletonLoader';
import CategoryCard from '../components/CategoryCard';

function getDeskCellClasses(index) {
  const isLgColStart = index % 3 === 0;
  const isLgColEnd = index % 3 === 2;
  const isSmColEnd = index % 2 === 1;

  return [
    'border-b border-rule',
    isSmColEnd ? 'sm:pl-6 sm:pr-0 sm:border-r-0' : 'sm:pr-6 sm:border-r sm:border-rule',
    isLgColStart
      ? 'lg:pl-0 lg:pr-6 lg:border-r lg:border-rule'
      : isLgColEnd
        ? 'lg:pl-6 lg:pr-0 lg:border-r-0'
        : 'lg:px-6 lg:border-r lg:border-rule',
  ].join(' ');
}

export default function Topics() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCategoriesWithArticles = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const categoriesWithData = await Promise.all(
        NEWS_CATEGORIES.map(async (category) => {
          try {
            const data = await getNewsByCategory(category.id, { pageSize: 1 });
            return {
              ...category,
              articleCount: data.totalResults || 0,
              hasArticles: Boolean(data.articles?.length),
            };
          } catch {
            return { ...category, articleCount: 0, hasArticles: false };
          }
        }),
      );

      setCategories(categoriesWithData);
    } catch (err) {
      setError(`Failed to load sections: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategoriesWithArticles();
  }, [fetchCategoriesWithArticles]);

  return (
    <div className="mx-auto max-w-[85rem] px-4 py-8 sm:px-6 md:py-10 lg:px-8">
      <section className="pb-5">
        <p className="font-serif text-sm italic text-accent">Edition Index</p>
        <h1 className="mt-1 font-serif text-3xl font-bold leading-tight text-ink sm:text-4xl">
          Sections &amp; Topics
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
          Browse reporting organized by editorial desk across global markets, science, technology, health, culture, and civic affairs.
        </p>
      </section>

      <div className="print-double-rule mb-2" aria-hidden="true" />

      <section>
        {error && (
          <div
            role="alert"
            className="my-6 flex flex-wrap items-center justify-between gap-4 border-l-2 border-accent bg-subtle px-4 py-3 text-sm text-ink"
          >
            <span className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              {error}
            </span>
            <button
              type="button"
              onClick={fetchCategoriesWithArticles}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-none border border-rule-control bg-paper px-3 py-1.5 text-xs font-semibold text-ink hover:border-rule-strong hover:bg-surface"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Retry
            </button>
          </div>
        )}

        {isLoading ? (
          <SkeletonLoader type="topics" count={7} />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category, index) => (
                <div key={category.id} className={getDeskCellClasses(index)}>
                  <CategoryCard category={category} />
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/"
                className="inline-flex min-h-10 items-center gap-2 rounded-none border border-rule-control px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-rule-strong hover:bg-subtle"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Front Page
              </Link>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
