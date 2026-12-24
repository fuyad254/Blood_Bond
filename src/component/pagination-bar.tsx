"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import type { IPaginationMeta } from "@/type/pagination";

function getPageItems(currentPage: number, totalPages: number) {
  const pages = new Set([
    1,
    totalPages,
    currentPage - 1,
    currentPage,
    currentPage + 1,
  ]);
  const sortedPages = Array.from(pages)
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);

  const items: Array<number | "ellipsis"> = [];
  sortedPages.forEach((page, index) => {
    const previous = sortedPages[index - 1];
    if (previous !== undefined && page - previous > 1) {
      items.push("ellipsis");
    }
    items.push(page);
  });

  return items;
}

export function PaginationBar({
  meta,
  basePath,
}: {
  meta: IPaginationMeta;
  basePath: string;
}) {
  if (meta.totalPages <= 1) return null;

  return (
    <div className="border-t border-gray-100 px-5 py-4">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href={`${basePath}?page=${Math.max(1, meta.page - 1)}`}
              aria-disabled={meta.page <= 1 || undefined}
              tabIndex={meta.page <= 1 ? -1 : undefined}
              className={
                meta.page <= 1 ? "pointer-events-none opacity-50" : undefined
              }
            />
          </PaginationItem>

          {getPageItems(meta.page, meta.totalPages).map((item, index) =>
            item === "ellipsis" ? (
              <PaginationItem key={`ellipsis-${index}`}>
                <PaginationEllipsis />
              </PaginationItem>
            ) : (
              <PaginationItem key={item}>
                <PaginationLink
                  href={`${basePath}?page=${item}`}
                  isActive={item === meta.page}
                >
                  {item}
                </PaginationLink>
              </PaginationItem>
            ),
          )}

          <PaginationItem>
            <PaginationNext
              href={`${basePath}?page=${Math.min(
                meta.totalPages,
                meta.page + 1,
              )}`}
              aria-disabled={meta.page >= meta.totalPages || undefined}
              tabIndex={meta.page >= meta.totalPages ? -1 : undefined}
              className={
                meta.page >= meta.totalPages
                  ? "pointer-events-none opacity-50"
                  : undefined
              }
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
