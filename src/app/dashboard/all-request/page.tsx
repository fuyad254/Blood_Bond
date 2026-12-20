
import { getAllRequest } from "@/api/apiCallToBackend";
import AllRequestClient from "@/component/dashboardReleted/requestDetailsCard";
import { Droplets } from "lucide-react";

export default async function AllRequestPage() {
  const data = await getAllRequest();

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-border/80 bg-card p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary ring-1 ring-border/60">
              <Droplets className="size-6" />
            </div>

            <div>
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                All donation requests
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                Review and manage donation requests from all users. This
                section is available to volunteers and admins.
              </p>
            </div>
          </div>
        </div>
      </section>

      <AllRequestClient data={data} />
    </div>
  );
}
