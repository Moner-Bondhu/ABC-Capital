// Instant shell for insight pages while the slug resolves.
export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading article" className="animate-pulse">
      <div className="mx-auto max-w-4xl px-6 pt-14 md:pt-20">
        <div className="h-4 w-56 rounded bg-surface-2" />
        <div className="mt-6 h-14 w-full rounded bg-surface-2" />
        <div className="mt-3 h-14 w-2/3 rounded bg-surface-2" />
        <div className="mt-6 h-5 w-full rounded bg-surface-2" />
        <div className="mt-3 h-5 w-1/2 rounded bg-surface-2" />
        <div className="mt-12 aspect-[16/9] w-full rounded-2xl bg-surface-2" />
      </div>
    </div>
  );
}
