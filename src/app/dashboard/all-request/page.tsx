import { getAllRequest } from "@/api/apiCallToBackend";
import AllRequestClient from "@/component/dashboardReleted/requestDetailsCard";
import {
  DEFAULT_PAGE_LIMIT,
  normalizePaginationMeta,
  parsePageParam,
} from "@/lib/pagination-params";
import { Droplets } from "lucide-react";

export default async function AllRequestPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  let currentPage = parsePageParam((await searchParams).page);
  let result = await getAllRequest(currentPage, DEFAULT_PAGE_LIMIT);
  const totalPages = result?.meta?.totalPages ?? 0;

  // If the URL asks for a page beyond the last page, load the last page instead.
  if (totalPages > 0 && currentPage > totalPages) {
    currentPage = totalPages;
    result = await getAllRequest(currentPage, result.meta?.limit ?? DEFAULT_PAGE_LIMIT);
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

      <AllRequestClient
        data={data}
        meta={meta}
        basePath="/dashboard/all-request"
      />
    </div>
  );
}
