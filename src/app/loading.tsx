export default function Loading() {
  return (
    <main className="flex min-h-[70svh] items-center justify-center px-4">
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 text-sm text-muted-foreground shadow-sm">
        <span className="size-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        Loading...
      </div>
    </main>
  );
}
