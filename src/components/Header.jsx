import { useContext, useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Newspaper, Sun, X } from 'lucide-react';
import { ThemeContext } from '../contexts/ThemeContext';
import { NEWS_CATEGORIES } from '../data/categories';

const PRIMARY_NAV = [
  { to: '/', label: 'Home' },
  { to: '/topics', label: 'Topics' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef(null);
  const menuTitleId = useId();

  const todayLabel = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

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

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-rule-control bg-surface text-ink transition-[transform,border-color,background-color] duration-150 ease-[var(--ease-out)] hover:bg-subtle active:scale-95 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            <Link
              to="/"
              className="inline-flex items-center gap-2.5 rounded-md py-1 text-ink transition-opacity duration-150 hover:opacity-80"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-ink text-paper">
                <Newspaper className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-2xl font-bold tracking-normal text-ink">
                NewsFeeds
              </span>
            </Link>
          </div>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative inline-flex min-h-10 items-center rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-ink font-semibold after:absolute after:inset-x-3.5 after:bottom-1 after:h-0.5 after:bg-accent'
                      : 'text-ink-secondary hover:bg-subtle hover:text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-xs text-ink-muted tabular-nums md:inline">
              {todayLabel}
            </span>

            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === 'dark'}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-rule-control bg-surface text-ink transition-[transform,border-color,background-color] duration-150 ease-[var(--ease-out)] hover:bg-subtle active:scale-95"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Moon className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Section strip */}
        <div className="border-t border-rule bg-surface/75">
          <nav
            aria-label="News sections"
            className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-4 py-2 pr-8 [mask-image:linear-gradient(to_right,black_94%,transparent)] [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `inline-flex min-h-9 shrink-0 items-center rounded-md px-3 py-1 text-xs font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-ink text-paper font-semibold'
                    : 'text-ink-secondary hover:bg-subtle hover:text-ink'
                }`
              }
            >
              Top Stories
            </NavLink>
            {NEWS_CATEGORIES.map((cat) => (
              <NavLink
                key={cat.id}
                to={`/topics/${cat.id}`}
                className={({ isActive }) =>
                  `inline-flex min-h-9 shrink-0 items-center rounded-md px-3 py-1 text-xs font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-ink text-paper font-semibold'
                      : 'text-ink-secondary hover:bg-subtle hover:text-ink'
                  }`
                }
              >
                {cat.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile navigation dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={menuTitleId}
        onClose={() => setMenuOpen(false)}
        className="m-auto w-[min(92vw,24rem)] rounded-lg border border-rule-control bg-surface p-0 text-ink shadow-2xl"
        closedby="any"
      >
        <div className="p-5">
          <div className="flex items-center justify-between border-b border-rule pb-3">
            <h2 id={menuTitleId} className="font-serif text-xl font-bold text-ink">
              Sections & Pages
            </h2>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-ink-secondary transition hover:bg-subtle hover:text-ink"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="mt-4 flex flex-col gap-1">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-11 items-center rounded-md px-3.5 py-2 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-subtle font-semibold text-ink'
                      : 'text-ink-secondary hover:bg-subtle hover:text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 border-t border-rule pt-4">
            <p className="mb-2 font-mono text-xs uppercase tracking-wide text-ink-muted">
              Desks
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {NEWS_CATEGORIES.map((cat) => (
                <NavLink
                  key={cat.id}
                  to={`/topics/${cat.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-10 items-center rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-ink bg-ink text-paper'
                        : 'border-rule bg-paper text-ink-secondary hover:border-rule-control hover:text-ink'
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
