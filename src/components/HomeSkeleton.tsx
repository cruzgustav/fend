export function HomeSkeleton() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <div className="h-8 w-full animate-pulse bg-zinc-200" />
      <div className="flex items-center gap-3 px-4 py-4">
        <div className="h-9 w-9 rounded-full bg-zinc-200 animate-pulse" />
        <div className="space-y-2">
          <div className="h-3 w-32 rounded bg-zinc-200 animate-pulse" />
          <div className="h-2 w-20 rounded bg-zinc-100 animate-pulse" />
        </div>
      </div>

      <div className="px-4 pb-4">
        <div className="h-10 w-full rounded-full bg-zinc-100 animate-pulse" />
      </div>

      <div className="flex gap-3 overflow-x-auto px-4 pb-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-20 w-20 flex-shrink-0 rounded-full bg-gradient-to-tr from-zinc-200 to-zinc-100 animate-pulse"
          />
        ))}
      </div>

      <div className="px-4 pb-6">
        <div className="h-40 w-full rounded-2xl bg-zinc-200 animate-pulse" />
      </div>

      <div className="px-4">
        <div className="mb-3 flex gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-7 flex-1 rounded-full bg-zinc-100 animate-pulse"
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 pb-10">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="aspect-[4/5] w-full rounded-2xl bg-zinc-200 animate-pulse" />
              <div className="h-3 w-24 rounded bg-zinc-200 animate-pulse" />
              <div className="h-3 w-16 rounded bg-zinc-100 animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

