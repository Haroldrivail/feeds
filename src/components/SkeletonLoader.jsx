function CardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-md border border-rule bg-surface">
      <div className="aspect-[16/10] w-full bg-subtle motion-safe:animate-pulse" />
      <div className="flex flex-1 flex-col p-5">
        <div className="h-3 w-24 rounded bg-subtle" />
        <div className="mt-3 h-5 w-full rounded bg-subtle" />
        <div className="mt-2 h-5 w-4/5 rounded bg-subtle" />
        <div className="mt-4 h-3.5 w-full rounded bg-subtle" />
        <div className="mt-1.5 h-3.5 w-2/3 rounded bg-subtle" />
        <div className="mt-auto flex items-center justify-between border-t border-rule pt-4 mt-5">
          <div className="h-3 w-20 rounded bg-subtle" />
          <div className="h-3 w-16 rounded bg-subtle" />
        </div>
      </div>
    </div>
  );
}

export default function SkeletonLoader({ type = 'editorial', count = 9 }) {
  if (type === 'topics') {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="rounded-md border border-rule bg-surface p-6 motion-safe:animate-pulse"
          >
            <div className="flex items-center justify-between">
              <div className="h-10 w-10 rounded-md bg-subtle" />
              <div className="h-4 w-20 rounded bg-subtle" />
            </div>
            <div className="mt-5 h-6 w-1/2 rounded bg-subtle" />
            <div className="mt-3 h-4 w-full rounded bg-subtle" />
            <div className="mt-1.5 h-4 w-5/6 rounded bg-subtle" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8" aria-busy="true">
      {/* Lead story skeleton matching Home/TopicArticles 12-col layout */}
      <div className="grid grid-cols-1 overflow-hidden rounded-md border border-rule bg-surface lg:grid-cols-12">
        <div className="aspect-[16/10] w-full bg-subtle motion-safe:animate-pulse lg:col-span-7" />
        <div className="flex flex-col justify-between p-6 lg:col-span-5 lg:p-8">
          <div>
            <div className="h-3.5 w-28 rounded bg-subtle" />
            <div className="mt-4 h-7 w-full rounded bg-subtle" />
            <div className="mt-2 h-7 w-5/6 rounded bg-subtle" />
            <div className="mt-5 h-4 w-full rounded bg-subtle" />
            <div className="mt-2 h-4 w-4/5 rounded bg-subtle" />
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-rule pt-4">
            <div className="h-3.5 w-28 rounded bg-subtle" />
            <div className="h-4 w-24 rounded bg-subtle" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: Math.max(0, count - 1) }).map((_, index) => (
          <CardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}
