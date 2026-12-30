import { LoadingPanel } from "@/components/ui/loading-spinner";

export default function FindDonorLoading() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <div className="mb-3 h-5 w-32 animate-pulse rounded-full bg-muted" />
        <div className="h-10 w-72 max-w-full animate-pulse rounded-xl bg-muted" />
        <div className="mt-3 h-12 w-full max-w-2xl animate-pulse rounded-xl bg-muted/70" />
      </header>

      <div className="h-52 w-full animate-pulse rounded-2xl border border-border/60 bg-muted/40" />

      <div className="mt-8">
        <LoadingPanel
          label="Searching for donors..."
          description="Matching blood group and location"
          skeleton="table"
        />
      </div>
    </main>
  );
}
