// Instant shell for sector pages while the slug resolves.
export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading sector" className="animate-pulse">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pt-14 pb-16 md:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:px-10">
        <div className="min-w-0">
          <div className="h-4 w-40 rounded bg-surface-2" />
          <div className="mt-6 h-16 w-3/4 rounded bg-surface-2" />
          <div className="mt-6 h-5 w-full max-w-2xl rounded bg-surface-2" />
          <div className="mt-3 h-5 w-2/3 max-w-2xl rounded bg-surface-2" />
          <div className="mt-8 flex gap-2">
            <div className="h-8 w-28 rounded-full bg-surface-2" />
            <div className="h-8 w-24 rounded-full bg-surface-2" />
            <div className="h-8 w-32 rounded-full bg-surface-2" />
          </div>
        </div>
        <div className="mx-auto aspect-square w-full max-w-xl rounded-3xl bg-surface-2 lg:max-w-none" />
      </div>
    </div>
  );
}
