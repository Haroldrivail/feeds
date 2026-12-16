import { useId } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchForm({
  search,
  setSearch,
  handleSearch,
  autoFocus = false,
  placeholder = 'Search headlines, sources, topics...',
}) {
  const inputId = useId();

  const onSubmit = (e) => {
    e.preventDefault();
    handleSearch(search);
  };

  const handleClear = () => {
    setSearch('');
    handleSearch('');
  };

  return (
    <form
      role="search"
      aria-label="Search news articles"
      onSubmit={onSubmit}
      className="flex w-full items-stretch gap-2"
    >
      <div className="relative min-w-0 flex-1">
        <label htmlFor={inputId} className="sr-only">
          Search articles
        </label>
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
        />
        <input
          id={inputId}
          type="search"
          name="q"
          placeholder={placeholder}
          className="min-h-11 w-full rounded-md border border-rule-control bg-surface py-2 pl-9 pr-10 text-base text-ink placeholder-ink-muted transition-colors duration-150 hover:border-ink-secondary sm:text-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          autoFocus={autoFocus}
          enterKeyHint="search"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
        />
        {search && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-1.5 top-1/2 inline-flex min-h-9 min-w-9 -translate-y-1/2 items-center justify-center rounded-md text-ink-secondary transition hover:bg-subtle hover:text-ink"
            aria-label="Clear search"
            title="Clear search"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
      <button
        type="submit"
        className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-on-accent transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-accent-hover active:scale-[0.98]"
        aria-label="Search"
      >
        <Search className="h-4 w-4 sm:hidden" aria-hidden="true" />
        <span className="hidden sm:inline">Search</span>
      </button>
    </form>
  );
}
