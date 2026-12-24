import { getAllUser } from "@/api/apiCallToBackend";
import { PaginationBar } from "@/component/pagination-bar";
import {
  DEFAULT_PAGE_LIMIT,
  normalizePaginationMeta,
  parsePageParam,
} from "@/lib/pagination-params";
import type { IPaginationMeta } from "@/type/pagination";
import { Users } from "lucide-react";
import { AllUsersTable, type UserRow } from "../../../component/all-users-table";

type UsersResponse =
  | UserRow[]
  | {
      data?: UserRow[];
      users?: UserRow[];
      meta?: Partial<IPaginationMeta>;
    };

export default async function AllUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  let currentPage = parsePageParam((await searchParams).page);
  let result = (await getAllUser(currentPage, DEFAULT_PAGE_LIMIT)) as UsersResponse;
  let meta: Partial<IPaginationMeta> | undefined;

  if (!Array.isArray(result)) {
    meta = result?.meta;
    const totalPages = meta?.totalPages ?? 0;

    // If the URL asks for a page beyond the last page, load the last page instead.
    if (totalPages > 0 && currentPage > totalPages) {
      currentPage = totalPages;
      result = (await getAllUser(
        currentPage,
        meta?.limit ?? DEFAULT_PAGE_LIMIT,
      )) as UsersResponse;
      meta = Array.isArray(result) ? undefined : result?.meta;
    }
  }

  const users = Array.isArray(result)
    ? result
    : result?.data ?? result?.users ?? [];

  const paginationMeta = normalizePaginationMeta(
    meta,
    currentPage,
    users.length,
    DEFAULT_PAGE_LIMIT,
  );

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-border/80 bg-card p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary ring-1 ring-border/60">
            <Users className="size-5" />
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              All users
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              Manage donors, volunteers, and admins from one place. This section
              is available to admins.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <AllUsersTable users={users} meta={paginationMeta} />
        </div>

        <PaginationBar meta={paginationMeta} basePath="/dashboard/all-users" />
      </section>
    </div>
  );
}
