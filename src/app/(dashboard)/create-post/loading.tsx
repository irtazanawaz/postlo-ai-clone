export default function CreatePostLoading() {
  return (
    <div className="p-3 sm:p-4 lg:p-6 min-h-full bg-dark2">
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-4 items-start">
        <div className="rounded-2xl border border-border bg-surface-800">
          <div className="flex items-center px-4 sm:px-5 py-4 border-b border-border">
            <div className="h-4 w-28 rounded-md bg-white/8 animate-pulse" />
          </div>

          <div className="p-4 sm:p-5 flex flex-col gap-5">
            <div className="rounded-lg px-4 py-3.5 border border-border bg-white/4 animate-pulse h-14" />

            <div className="rounded-lg border border-border overflow-hidden bg-dark4">
              <div className="h-[148px] animate-pulse bg-white/4" />
              <div className="flex items-center gap-2 px-3 py-2 border-t border-border">
                <div className="size-7 rounded-md bg-white/8 animate-pulse" />
                <div className="h-6 w-24 rounded-md bg-white/8 animate-pulse" />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="h-3 w-16 rounded bg-white/8 animate-pulse" />
              <div className="h-6 w-14 rounded-md bg-white/8 animate-pulse" />
            </div>

            <div className="flex flex-col gap-3">
              <div className="h-3 w-12 rounded bg-white/8 animate-pulse" />
              <div className="flex gap-2">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="size-16 rounded-xl bg-white/8 animate-pulse"
                    style={{ animationDelay: `${i * 0.07}s` }}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="h-3 w-20 rounded bg-white/8 animate-pulse" />
              <div className="rounded-xl border border-border bg-dark4 p-4 flex items-center gap-3 animate-pulse">
                <div className="size-8 rounded-full bg-white/10" />
                <div className="flex-1 flex flex-col gap-2">
                  <div className="h-3 w-24 rounded bg-white/10" />
                  <div className="h-2.5 w-16 rounded bg-white/8" />
                </div>
              </div>
            </div>

            {/* Publish button */}
            <div className="h-10 rounded-xl bg-white/8 animate-pulse" />
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface-800">
          <div className="flex items-center px-4 py-3.5 border-b border-border">
            <div className="h-4 w-20 rounded-md bg-white/8 animate-pulse" />
          </div>
          <div className="p-4 flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <div className="size-9 rounded-full bg-white/8 animate-pulse" />
              <div className="flex flex-col gap-1.5">
                <div className="h-3 w-24 rounded bg-white/8 animate-pulse" />
                <div className="h-2.5 w-16 rounded bg-white/6 animate-pulse" />
              </div>
            </div>
            <div className="space-y-2 mt-1">
              <div className="h-3 w-full rounded bg-white/8 animate-pulse" />
              <div className="h-3 w-4/5 rounded bg-white/8 animate-pulse" />
              <div className="h-3 w-3/5 rounded bg-white/6 animate-pulse" />
            </div>
            <div className="rounded-xl bg-white/6 animate-pulse h-44 mt-1" />
          </div>
        </div>
      </div>
    </div>
  );
}
