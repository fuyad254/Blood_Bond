import { LoadingPanel } from "@/components/ui/loading-spinner";

export default function DonationRequestsLoading() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <div className="mb-3 h-5 w-32 animate-pulse rounded-full bg-muted" />
        <div className="h-10 w-80 max-w-full animate-pulse rounded-xl bg-muted" />
        <div className="mt-3 h-12 w-full max-w-2xl animate-pulse rounded-xl bg-muted/70" />
      </header>

      <LoadingPanel
        label="Loading donation requests..."
        description="Finding people who need your support"
        skeleton="cards"
      />
    </main>
  );
}
