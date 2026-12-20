import { useContext, useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { ThemeContext } from '../contexts/ThemeContext';
import { NEWS_CATEGORIES } from '../data/categories';
import SearchForm from './SearchForm';

const PRIMARY_NAV = [
  { to: '/', label: 'Front Page', end: true },
  { to: '/topics', label: 'Topics', end: false },
  { to: '/about', label: 'About', end: true },
  { to: '/contact', label: 'Contact', end: true },
];

export default function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [headerQuery, setHeaderQuery] = useState('');
  const dialogRef = useRef(null);
  const menuTitleId = useId();
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q') || '';
    if (isHome) {
      setHeaderQuery(q);
    }
  }, [isHome, location.search]);

  const todayLabel = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  const handleHeaderSearch = (query) => {
    const trimmed = query.trim();
    if (!trimmed) {
      navigate('/');
      return;
    }
    navigate(`/?q=${encodeURIComponent(trimmed)}`);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (menuOpen) {
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
      }
    } else if (dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
  }, [menuOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e) => {
      pressedOutside = e.target === dialog && isOutside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && e.target === dialog && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const mastheadContent = (
    <Link
      to="/"
      className="text-ink transition-opacity duration-150 hover:opacity-80"
    >
      NewsFeeds
    </Link>
  );

  return (
    <>
      <header className="bg-paper text-ink">
        {/* Top hairline utility line */}
        <div className="border-b border-rule">
          <div className="mx-auto grid max-w-[85rem] grid-cols-[1fr_auto] items-center gap-3 px-4 py-1.5 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={menuOpen}
                title="Sections & pages"
                className="inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-none border border-rule text-ink transition-colors duration-150 hover:border-rule-strong hover:bg-subtle lg:hidden"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="truncate font-serif text-[0.8125rem] italic text-ink-secondary tabular-nums">
                {todayLabel}
              </p>
            </div>

            <p className="hidden text-center font-serif text-[0.8125rem] italic text-ink-muted lg:block">
              Independent Global Dispatch
            </p>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-expanded={searchOpen}
                aria-controls="masthead-search-bar"
                aria-label={searchOpen ? 'Close search bar' : 'Search headlines'}
                title={searchOpen ? 'Close search' : 'Search headlines'}
                className={`inline-flex min-h-10 min-w-10 items-center justify-center rounded-none border transition-colors duration-150 sm:min-h-8 sm:min-w-8 ${
                  searchOpen
                    ? 'border-rule-strong bg-ink text-paper'
                    : 'border-transparent text-ink hover:border-rule hover:bg-subtle'
                }`}
              >
                {searchOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Search className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-pressed={theme === 'dark'}
                aria-label={theme === 'dark' ? 'Switch to light edition' : 'Switch to dark edition'}
                title={theme === 'dark' ? 'Light newsprint' : 'Dark ink'}
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-none border border-transparent text-ink transition-colors duration-150 hover:border-rule hover:bg-subtle sm:min-h-8 sm:min-w-8"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Centered broadsheet masthead */}
        <div className="mx-auto max-w-[85rem] px-4 py-3 text-center sm:px-6 sm:py-4 lg:px-8">
          {isHome ? (
            <h1 className="masthead-title m-0">{mastheadContent}</h1>
          ) : (
            <div className="masthead-title">{mastheadContent}</div>
          )}
        </div>

        {/* Double horizontal print rule framing masthead */}
        <div className="mx-auto max-w-[85rem] px-4 sm:px-6 lg:px-8">
          <div className="print-double-rule" aria-hidden="true" />
        </div>
      </header>

      {/* Thin sticky single-row rubric bar */}
      <div className="sticky top-0 z-40 border-b border-rule-strong bg-paper/95 backdrop-blur-xs">
        <div className="mx-auto max-w-[85rem] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary sections"
            className="flex items-center justify-start gap-5 overflow-x-auto py-2 [scrollbar-width:none] md:justify-center [&::-webkit-scrollbar]:hidden"
          >
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `shrink-0 whitespace-nowrap py-1 text-[0.8125rem] transition-colors duration-150 ${
                    isActive
                      ? 'font-semibold text-accent underline decoration-2 underline-offset-[0.45rem]'
                      : 'font-medium text-ink hover:text-accent'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <span className="h-3.5 w-px shrink-0 bg-rule" aria-hidden="true" />

            {NEWS_CATEGORIES.map((cat) => (
              <NavLink
                key={cat.id}
                to={`/topics/${cat.id}`}
                className={({ isActive }) =>
                  `shrink-0 whitespace-nowrap py-1 font-serif text-[0.875rem] italic transition-colors duration-150 ${
                    isActive
                      ? 'font-semibold text-accent underline decoration-2 underline-offset-[0.45rem]'
                      : 'text-ink-secondary hover:text-ink'
                  }`
                }
              >
                {cat.shortName}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Inline expandable sharp broadsheet search bar */}
        {searchOpen && (
          <div
            id="masthead-search-bar"
            className="border-t border-rule bg-subtle"
          >
            <div className="mx-auto max-w-2xl px-4 py-3 sm:px-6">
              <SearchForm
                search={headerQuery}
                setSearch={setHeaderQuery}
                handleSearch={handleHeaderSearch}
                autoFocus
                placeholder="Search headlines, desks, or sources..."
              />
            </div>
          </div>
        )}
      </div>

      {/* Mobile navigation dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={menuTitleId}
        onClose={() => setMenuOpen(false)}
        className="m-auto w-[min(92dvw,24rem)] rounded-none border border-rule-strong bg-paper p-0 text-ink"
        closedby="any"
      >
        <div className="p-5">
          <div className="flex items-center justify-between border-b-2 border-rule-strong pb-3">
            <h2 id={menuTitleId} className="font-serif text-xl font-bold text-ink">
              Edition Directory
            </h2>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-none border border-transparent text-ink-secondary transition hover:border-rule hover:bg-subtle hover:text-ink"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="mt-3 divide-y divide-rule">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-11 items-center justify-between py-2.5 text-base transition-colors ${
                    isActive
                      ? 'font-semibold text-accent'
                      : 'font-medium text-ink hover:text-accent'
                  }`
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 border-t border-rule-strong pt-4">
            <p className="mb-2 font-serif text-sm italic text-ink-muted">
              Editorial Desks
            </p>
            <div className="grid grid-cols-2 divide-y divide-rule border-t border-rule">
              {NEWS_CATEGORIES.map((cat) => (
                <NavLink
                  key={cat.id}
                  to={`/topics/${cat.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-10 items-center py-2 pr-3 font-serif text-[0.95rem] italic transition-colors ${
                      isActive
                        ? 'font-semibold text-accent underline underline-offset-4'
                        : 'text-ink-secondary hover:text-ink'
                    }`
                  }
                >
                  {cat.name}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
