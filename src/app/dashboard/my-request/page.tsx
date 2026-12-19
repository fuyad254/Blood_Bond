import { ClipboardList } from "lucide-react";

export default function MyRequestPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-border/80 bg-card p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary ring-1 ring-border/60">
            <ClipboardList className="size-5" />
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              My requests
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              View and manage blood donation requests you have created. Your
              request list will appear here.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-dashed border-border bg-muted/30 p-6 text-sm text-muted-foreground">
          You haven&apos;t created any donation requests yet.
        </div>
      </section>
    </div>
  );
}
