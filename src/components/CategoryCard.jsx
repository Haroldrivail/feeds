import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Cpu,
  Film,
  FlaskConical,
  Globe,
  HeartPulse,
  Trophy,
} from 'lucide-react';

const ICON_MAP = {
  Briefcase,
  Cpu,
  FlaskConical,
  HeartPulse,
  Trophy,
  Film,
  Globe,
};

export default function CategoryCard({ category }) {
  const IconComponent = ICON_MAP[category.iconName] || Globe;

  return (
    <Link
      to={`/topics/${category.id}`}
      className="group flex h-full flex-col justify-between rounded-md border border-rule bg-surface p-6 transition-[transform,border-color] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-rule-control"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex h-10 w-10 items-center justify-center rounded-md border ${
              category.toneClass || 'border-rule bg-subtle text-ink'
            }`}
          >
            <IconComponent className="h-5 w-5" aria-hidden="true" />
          </span>
          {category.articleCount > 0 && (
            <span className="rounded border border-rule bg-paper px-2 py-0.5 font-mono text-xs text-ink-secondary tabular-nums">
              {category.articleCount.toLocaleString()} dispatches
            </span>
          )}
        </div>

        <h2 className="mt-5 font-serif text-xl font-bold text-ink group-hover:text-accent">
          {category.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary line-clamp-3">
          {category.description}
        </p>
      </div>

      <div className="mt-6 flex items-center gap-1.5 border-t border-rule pt-4 text-sm font-semibold text-ink transition-colors group-hover:text-accent">
        <span>Explore {category.name.toLowerCase()}</span>
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
