import { Loader2 } from 'lucide-react';

export default function LoadingIndicator({ size = 'md', text = 'Loading dispatches...' }) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-7 w-7',
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center py-10 text-ink-secondary"
    >
      <Loader2
        className={`${sizeClasses[size] || sizeClasses.md} text-accent motion-safe:animate-spin`}
        aria-hidden="true"
      />
      {text && <p className="mt-3 font-serif text-sm italic text-ink-secondary">{text}</p>}
    </div>
  );
}
