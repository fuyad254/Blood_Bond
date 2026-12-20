import { getDonorCreatedRequest } from "@/api/apiCallToBackend";
import AllRequestClient from "@/component/dashboardReleted/requestDetailsCard";
import { auth } from "@/lib/auth";
import { Droplets } from "lucide-react";
import { headers } from "next/headers";

export default async function AllRequestPage() {
  const session = await auth.api.getSession({
    headers: await headers() // you need to pass the headers object.
})
  const data = await getDonorCreatedRequest(session?.user.email);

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
                My donation requests
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                Review and manage donation requests.
              </p>
            </div>
          </div>
        </div>
      </section>

      <AllRequestClient data={data} />
    </div>
  );
}
