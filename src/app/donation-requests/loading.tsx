export default function DonationRequestsLoading() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="h-5 w-28 animate-pulse rounded-full bg-muted" />
        <div className="mt-4 h-10 w-80 max-w-full animate-pulse rounded-xl bg-muted" />
        <div className="mt-3 h-16 max-w-2xl animate-pulse rounded-xl bg-muted" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <div
            key={item}
            className="h-72 animate-pulse rounded-2xl border border-border bg-muted/40"
          />
        ))}
        <p>asdfasdf</p>
      </div>
    </main>
  );
}
