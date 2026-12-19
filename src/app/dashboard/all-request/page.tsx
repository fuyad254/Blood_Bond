import { Droplets } from "lucide-react";

export default function AllRequestPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-border/80 bg-card p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary ring-1 ring-border/60">
            <Droplets className="size-5" />
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              All donation requests
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              Review and manage donation requests from all users. This section is
              available to volunteers and admins.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-dashed border-border bg-muted/30 p-6 text-sm text-muted-foreground">
          No donation requests found.
        </div>
      </section>
    </div>
  );
}
