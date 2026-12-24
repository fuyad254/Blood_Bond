import type { IPaginationMeta } from "@/type/pagination";

export const DEFAULT_PAGE_LIMIT = 15;

export function parsePageParam(page?: string | string[]): number {
  const raw = Array.isArray(page) ? page[0] : page;
  const parsed = Number(raw);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

export function normalizePaginationMeta(
  meta: Partial<IPaginationMeta> | undefined,
  page: number,
  fallbackTotal: number,
  fallbackLimit = DEFAULT_PAGE_LIMIT,
): IPaginationMeta {
  return {
    total: meta?.total ?? fallbackTotal,
    page,
    limit: meta?.limit ?? fallbackLimit,
    totalPages: Math.max(1, meta?.totalPages ?? 1),
  };
}
