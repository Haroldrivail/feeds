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
      className="group flex h-full flex-col justify-between py-6 text-ink transition-colors duration-150"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <IconComponent
            className="h-5 w-5 text-accent"
            aria-hidden="true"
          />
          {category.articleCount > 0 && (
            <span className="font-serif text-xs italic text-ink-muted tabular-nums">
              {category.articleCount.toLocaleString()}{' '}
              {category.articleCount === 1 ? 'dispatch' : 'dispatches'}
            </span>
          )}
        </div>

        <h2 className="mt-4 font-serif text-2xl font-bold leading-snug text-ink transition-colors group-hover:text-accent group-hover:underline decoration-1 underline-offset-4">
          {category.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
          {category.description}
        </p>
      </div>

      <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-accent">
        <span>Open {category.name.toLowerCase()} desk</span>
        <ArrowRight
          className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
