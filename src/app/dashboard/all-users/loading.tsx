export default function AllUsersLoading() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-border/80 bg-card p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="size-11 shrink-0 animate-pulse rounded-2xl bg-muted" />
          <div className="space-y-2">
            <div className="h-6 w-40 animate-pulse rounded-md bg-muted" />
            <div className="h-4 w-96 max-w-full animate-pulse rounded-md bg-muted" />
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="flex justify-between">
            <div className="h-4 w-28 animate-pulse rounded bg-muted" />
            <div className="h-9 w-36 animate-pulse rounded-lg bg-muted" />
          </div>
          <div className="space-y-3 rounded-2xl border border-border p-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="h-10 animate-pulse rounded bg-muted/60"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
