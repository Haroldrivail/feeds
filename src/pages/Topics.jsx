import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, RotateCcw } from 'lucide-react';
import { getNewsByCategory } from '../utils/api';
import { NEWS_CATEGORIES } from '../data/categories';
import SkeletonLoader from '../components/SkeletonLoader';
import CategoryCard from '../components/CategoryCard';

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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-10">
      <section className="border-b border-rule pb-6">
        <h1 className="font-serif text-3xl font-bold text-ink sm:text-4xl">
          Sections &amp; Topics
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
          Browse coverage organized by editorial desk across global markets, science, technology, health, and civic reporting.
        </p>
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
              onClick={fetchCategoriesWithArticles}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-rule-control bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:bg-subtle"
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
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>

            <div className="mt-10 border-t border-rule pt-6">
              <Link
                to="/"
                className="inline-flex min-h-10 items-center gap-2 rounded-md border border-rule-control bg-surface px-4 py-2 text-sm font-medium text-ink transition hover:bg-subtle"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Top Stories
              </Link>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
