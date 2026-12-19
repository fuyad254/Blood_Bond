import { PlusCircle } from "lucide-react";

export default function CreateRequestPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-border/80 bg-card p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary ring-1 ring-border/60">
            <PlusCircle className="size-5" />
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              Create a donation request
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              Create a new blood donation request so nearby donors can respond
              quickly. Request creation functionality can be connected here next.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-4">
            <p className="text-sm font-medium text-foreground">Recipient details</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Add patient name, hospital, and contact information.
            </p>
          </div>
          <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-4">
            <p className="text-sm font-medium text-foreground">Blood & location</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Select blood group, district, upazila, and needed date.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
