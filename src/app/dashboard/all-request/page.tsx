import { getAllRequest } from "@/api/apiCallToBackend";
import AllRequestClient from "@/component/dashboardReleted/requestDetailsCard";
import type { IPaginationMeta } from "@/type/donationRequest";
import { Droplets } from "lucide-react";

const DEFAULT_LIMIT = 15;

export default async function AllRequestPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const { page } = await searchParams;
  const rawPage = Array.isArray(page) ? page[0] : page;
  const parsedPage = Number(rawPage);
  let currentPage =
    Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  let result = await getAllRequest(currentPage, DEFAULT_LIMIT);
  const requestedTotalPages = result?.meta?.totalPages ?? 0;

  // If the URL asks for a page beyond the last page, load the last page instead.
  if (requestedTotalPages > 0 && currentPage > requestedTotalPages) {
    currentPage = requestedTotalPages;
    result = await getAllRequest(currentPage, result.meta?.limit ?? DEFAULT_LIMIT);
  }

  const data = Array.isArray(result?.data) ? result.data : [];
  const meta: IPaginationMeta = {
    total: result?.meta?.total ?? data.length,
    page: currentPage,
    limit: result?.meta?.limit ?? DEFAULT_LIMIT,
    totalPages: Math.max(1, result?.meta?.totalPages ?? 1),
  };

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
