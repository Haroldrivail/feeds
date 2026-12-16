import { Loader2 } from 'lucide-react';

export default function LoadingIndicator({ size = 'md', text = 'Loading dispatches...' }) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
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
      {text && <p className="mt-3 text-sm text-ink-secondary">{text}</p>}
    </div>
  );
}
