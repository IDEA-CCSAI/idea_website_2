export default function LoadingEventDetails() {
  return (
    <main className="container py-10 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <p className="label" role="status">
          Loading event details…
        </p>
        <div className="mt-10 space-y-5 motion-safe:animate-pulse" aria-hidden="true">
          <div className="h-12 w-1/2 rounded bg-[var(--border)]" />
          <div className="h-5 w-3/5 rounded bg-[var(--border)]" />
          <div className="h-10 w-2/5 rounded bg-[var(--border)]" />
          <div className="border-b border-[var(--border)]" />
        </div>
      </div>
    </main>
  )
}
