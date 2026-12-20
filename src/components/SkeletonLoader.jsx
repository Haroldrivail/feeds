function ColumnSkeleton({ withImage = true }) {
  return (
    <div className="flex flex-col motion-safe:animate-pulse">
      {withImage && <div className="mb-3 aspect-[16/10] w-full rounded-none bg-subtle" />}
      <div className="h-3 w-24 rounded-none bg-subtle" />
      <div className="mt-2 h-5 w-full rounded-none bg-subtle" />
      <div className="mt-1.5 h-5 w-4/5 rounded-none bg-subtle" />
      <div className="mt-3 h-3.5 w-full rounded-none bg-subtle" />
      <div className="mt-1.5 h-3.5 w-2/3 rounded-none bg-subtle" />
    </div>
  );
}

export default function SkeletonLoader({ type = 'editorial', count = 8 }) {
  if (type === 'topics') {
    return (
      <div
        className="grid grid-cols-1 border-b border-rule sm:grid-cols-2 lg:grid-cols-3"
        aria-busy="true"
      >
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className={`border-b border-rule py-6 motion-safe:animate-pulse sm:border-r sm:pr-6 sm:[&:nth-child(2n)]:border-r-0 sm:[&:nth-child(2n)]:pl-6 sm:[&:nth-child(2n)]:pr-0 lg:border-r lg:px-6 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(3n)]:pr-0`}
          >
            <div className="flex items-center justify-between">
              <div className="h-5 w-5 rounded-none bg-subtle" />
              <div className="h-3 w-20 rounded-none bg-subtle" />
            </div>
            <div className="mt-4 h-6 w-1/2 rounded-none bg-subtle" />
            <div className="mt-2.5 h-3.5 w-full rounded-none bg-subtle" />
            <div className="mt-1.5 h-3.5 w-5/6 rounded-none bg-subtle" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div aria-busy="true">
      {/* Asymmetric 6 / 3 / 3 front-page skeleton */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-rule">
        <div className="motion-safe:animate-pulse lg:col-span-6 lg:pr-7">
          <div className="aspect-video w-full rounded-none bg-subtle" />
          <div className="mt-3 h-3.5 w-32 rounded-none bg-subtle" />
          <div className="mt-3 h-8 w-full rounded-none bg-subtle" />
          <div className="mt-2 h-8 w-4/5 rounded-none bg-subtle" />
          <div className="mt-4 h-4 w-full rounded-none bg-subtle" />
          <div className="mt-2 h-4 w-3/4 rounded-none bg-subtle" />
        </div>

        <div className="divide-y divide-rule border-t border-rule pt-6 lg:col-span-3 lg:border-t-0 lg:px-6 lg:pt-0">
          <div className="pb-5">
            <ColumnSkeleton withImage />
          </div>
          <div className="pt-5">
            <ColumnSkeleton withImage />
          </div>
        </div>

        <div className="border-t border-rule pt-6 lg:col-span-3 lg:border-t-0 lg:pl-6 lg:pt-0">
          <div className="mb-3 h-5 w-28 rounded-none bg-subtle" />
          <div className="divide-y divide-rule border-t-2 border-rule-strong">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="py-3 motion-safe:animate-pulse">
                <div className="h-3 w-28 rounded-none bg-subtle" />
                <div className="mt-2 h-4 w-full rounded-none bg-subtle" />
                <div className="mt-1 h-4 w-3/4 rounded-none bg-subtle" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="my-10 print-double-rule" aria-hidden="true" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: Math.max(4, count) }).map((_, index) => (
          <div
            key={index}
            className="border-b border-rule py-5 sm:border-r sm:pr-5 sm:[&:nth-child(2n)]:border-r-0 sm:[&:nth-child(2n)]:pl-5 sm:[&:nth-child(2n)]:pr-0 lg:border-r lg:px-5 lg:[&:nth-child(4n+1)]:pl-0 lg:[&:nth-child(4n)]:border-r-0 lg:[&:nth-child(4n)]:pr-0"
          >
            <ColumnSkeleton withImage={false} />
          </div>
        ))}
      </div>
    </div>
  );
}
