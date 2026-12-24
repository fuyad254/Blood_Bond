import { getDonorCreatedRequest } from "@/api/apiCallToBackend";
import AllRequestClient from "@/component/dashboardReleted/requestDetailsCard";
import { auth } from "@/lib/auth";
import {
  DEFAULT_PAGE_LIMIT,
  normalizePaginationMeta,
  parsePageParam,
} from "@/lib/pagination-params";
import { Droplets } from "lucide-react";
import { headers } from "next/headers";

export default async function MyRequestPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const session = await auth.api.getSession({
    headers: await headers(), // you need to pass the headers object.
  });

  let currentPage = parsePageParam((await searchParams).page);
  let result = await getDonorCreatedRequest(
    session?.user.email,
    currentPage,
    DEFAULT_PAGE_LIMIT,
  );
  const totalPages = result?.meta?.totalPages ?? 0;

  // If the URL asks for a page beyond the last page, load the last page instead.
  if (totalPages > 0 && currentPage > totalPages) {
    currentPage = totalPages;
    result = await getDonorCreatedRequest(
      session?.user.email,
      currentPage,
      result.meta?.limit ?? DEFAULT_PAGE_LIMIT,
    );
  }

  const data = Array.isArray(result?.data) ? result.data : [];
  const meta = normalizePaginationMeta(
    result?.meta,
    currentPage,
    data.length,
    DEFAULT_PAGE_LIMIT,
  );

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-border/80 bg-card p-6 shadow-sm">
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
      </section>

      <AllRequestClient
        data={data}
        meta={meta}
        basePath="/dashboard/my-request"
      />
    </div>
  );
}
