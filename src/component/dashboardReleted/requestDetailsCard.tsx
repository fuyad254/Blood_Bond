"use client";

import { FormEvent, useMemo, useState } from "react";
import { Plus, Eye, Pencil, Trash2, Check, X } from "lucide-react";
import {
  BloodGroup,
  IDonation,
  IDonationStatus,
  IPaginationMeta,
} from "@/type/donationRequest";
import Link from "next/link";
import {
  deleteDonation,
  editDonationRequestData,
  updateDonationReuestStatus,
} from "@/api/apiCallToBackend";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { authClient } from "@/lib/auth-client";

interface AllRequestClientProps {
  data: IDonation[];
  // Embedded mode renders only the request card (no page header or filters).
  embedded?: boolean;
  // The dashboard shows a fixed recent list, so it opts out of filters.
  showFilters?: boolean;
  // Maximum rows to render when filters are hidden.
  limit?: number;
  // Server-side pagination metadata; when provided, the pagination bar is shown.
  meta?: IPaginationMeta;
  // Base path used to build page links.
  basePath?: string;
}

type FilterStatus = "all" | IDonationStatus;
type DialogMode = "view" | "edit" | "delete";

const bloodGroups: BloodGroup[] = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
];

export interface IUpdateData {
  recipientName: string | undefined;
  bloodGroup: BloodGroup | undefined;
  recipientDistrict: string | undefined;
  recipientUpazila: string | undefined;
  hospitalName: string | undefined;
  fullAddress: string | undefined;
  donationDate: string | undefined;
  donationTime: string | undefined;
  requestMessage: string | undefined;
}

const filters: { label: string; value: FilterStatus }[] = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "In progress", value: "inprogress" },
  { label: "Done", value: "done" },
  { label: "Canceled", value: "canceled" },
];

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

const AllRequestClient = ({
  data,
  embedded = false,
  showFilters = true,
  limit,
  meta,
  basePath = "/dashboard/all-request",
}: AllRequestClientProps) => {
  const [activeFilter, setActiveFilter] = useState<FilterStatus>("all");
  const [dialogMode, setDialogMode] = useState<DialogMode | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<IDonation | null>(
    null,
  );
  const [editDraft, setEditDraft] = useState<IDonation | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSave, setIsSave] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  // Filter requests by status
  const filteredRequests = useMemo(() => {
    if (activeFilter === "all") return data;

    return data.filter((request) => request.status === activeFilter);
  }, [data, activeFilter]);

  // The dashboard uses the card without filters and caps the list at 3 rows.
  const visibleRequests = showFilters
    ? filteredRequests
    : data.slice(0, limit ?? data.length);

  // Action handlers

  const router = useRouter();
  const handleActions = async (id: string | undefined, statusData: string) => {
    try {
      setActionError(null);
      const result = await updateDonationReuestStatus(id, {
        status: statusData,
      });

      if (!result) throw new Error("Status update failed");

      router.refresh();
    } catch {
      // Keep the UI stable and show an inline message instead of a console error.
      setActionError("We couldn't update this request. Please try again.");
    }
  };

  const handleView = (request: IDonation) => {
    setSelectedRequest(request);
    setDialogMode("view");
  };

  const handleEdit = (request: IDonation) => {
    setSelectedRequest(request);
    setEditDraft({ ...request });
    setDialogMode("edit");
  };

  const handleSaveChanges = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setIsSave(true);
    setActionError(null);

    const updatedData = {
      recipientName: editDraft?.recipientName,
      bloodGroup: editDraft?.bloodGroup,
      recipientDistrict: editDraft?.recipientDistrict,
      recipientUpazila: editDraft?.recipientUpazila,
      hospitalName: editDraft?.hospitalName,
      fullAddress: editDraft?.fullAddress,
      donationDate: editDraft?.donationDate,
      donationTime: editDraft?.donationTime,
      requestMessage: editDraft?.requestMessage,
    };

    try {
      const result = await editDonationRequestData(editDraft?._id, updatedData);

      if (!result) throw new Error("Edit failed");

      setDialogMode(null);
      setSelectedRequest(null);
      setEditDraft(null);
      router.refresh();
    } catch {
      setActionError("We couldn't save this request. Please try again.");
    } finally {
      setIsSave(false);
    }
  };

  const handleDelete = (request: IDonation) => {
    setSelectedRequest(request);
    setDialogMode("delete");
  };

  const confirmDelete = async () => {
    if (!selectedRequest) return;

    setIsDeleting(true);
    setActionError(null);

    try {
      const result = await deleteDonation(selectedRequest._id);

      if (!result) throw new Error("Delete failed");

      setDialogMode(null);
      setSelectedRequest(null);
      router.refresh();
    } catch {
      setActionError("We couldn't delete this request. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  const closeDialog = () => {
    setDialogMode(null);
    setSelectedRequest(null);
    setEditDraft(null);
  };

  const updateEditDraft = (updates: Partial<IDonation>) => {
    setEditDraft((current) => (current ? { ...current, ...updates } : current));
  };

  const handleDone = (status: string, id: string | undefined) => {
    handleActions(id, status);
  };

  const handleCancel = (status: string, id: string | undefined) => {
    handleActions(id, status);
  };

  // Status badge styles
  const getStatusStyle = (status: IDonationStatus) => {
    switch (status) {
      case "pending":
        return "bg-amber-50 text-amber-700";

      case "inprogress":
        return "bg-blue-50 text-blue-700";

      case "done":
        return "bg-emerald-50 text-emerald-700";

      case "canceled":
        return "bg-red-50 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusLabel = (status: IDonationStatus) => {
    switch (status) {
      case "pending":
        return "Pending";

      case "inprogress":
        return "In Progress";

      case "done":
        return "Done";

      case "canceled":
        return "Canceled";

      default:
        return status;
    }
  };
  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString("en-CA", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  const cardClassName = embedded
    ? "w-full"
    : "min-h-screen bg-[#f8f8f6] px-4 py-8 sm:px-6 lg:px-8";
  const innerClassName = embedded ? "w-full" : "mx-auto max-w-7xl";
  const tableMinWidth = embedded ? "min-w-[820px]" : "min-w-[1050px]";
  const actionClassName =
    "inline-flex cursor-pointer items-center gap-1 rounded-sm text-gray-500 transition hover:text-[#c83f3f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c83f3f]/30";

  const { data: session } = authClient.useSession();
  // check role for volunteer that he can't delete or edit all donation request only can his request
  const checkRole = session?.user.role === "volunteer";

  return (
    <div className={cardClassName}>
      <div className={innerClassName}>
        {/* The full-page header is skipped in the embedded dashboard card. */}
        {!embedded && (
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-gray-400">
                Your Activity
              </p>

              <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                My donation requests
              </h1>

              <p className="mt-3 text-sm text-gray-500 sm:text-base">
                Track and manage the requests you&apos;ve created.
              </p>
            </div>

            <Link href={"/dashboard/create-request"}>
              <button
                type="button"
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#c83f3f] px-6 py-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#ad3030]"
              >
                <Plus size={18} />
                New request
              </button>
            </Link>
          </div>
        )}

        {/* Requests container */}
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
          {actionError && (
            <p
              role="alert"
              className="border-b border-red-100 bg-red-50 px-5 py-3 text-sm text-red-700"
            >
              {actionError}
            </p>
          )}

          {/* Filters stay on the dedicated requests pages only. */}
          {showFilters && (
            <div className="flex flex-col justify-between gap-4 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-2">
                {filters.map((filter) => {
                  const isActive = activeFilter === filter.value;

                  return (
                    <button
                      key={filter.value}
                      type="button"
                      onClick={() => setActiveFilter(filter.value)}
                      className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                        isActive
                          ? "bg-[#fff0f0] text-[#bd4141]"
                          : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>

              {meta && activeFilter === "all" ? (
                <p className="text-sm text-gray-400">
                  {meta.total === 0
                    ? "0 requests"
                    : `Showing ${(meta.page - 1) * meta.limit + 1}–${Math.min(
                        meta.page * meta.limit,
                        meta.total,
                      )} of ${meta.total} requests`}
                </p>
              ) : (
                <p className="text-sm text-gray-400">
                  {visibleRequests.length}{" "}
                  {visibleRequests.length === 1 ? "request" : "requests"}
                </p>
              )}
            </div>
          )}

          {/* The table scrolls horizontally inside the card on small screens. */}
          <div
            className={
              embedded ? "overflow-x-auto" : "hidden overflow-x-auto lg:block"
            }
          >
            <table
              className={`w-full ${tableMinWidth} border-collapse text-left`}
            >
              <thead>
                <tr className="bg-[#faf9f7] text-xs font-semibold text-gray-500">
                  <th className="px-6 py-5">Recipient</th>
                  <th className="px-6 py-5">Location</th>
                  <th className="px-6 py-5">Blood</th>
                  <th className="px-6 py-5">Date &amp; time</th>
                  <th className="px-6 py-5">Status</th>
                  <th className="px-6 py-5">Actions</th>
                </tr>
              </thead>

              <tbody>
                {visibleRequests.map((request, index) => (
                  <tr
                    key={request._id ?? index}
                    className="border-t border-gray-100 transition hover:bg-gray-50/60"
                  >
                    {/* Recipient */}
                    <td className="px-6 py-6">
                      <p className="font-semibold text-gray-900">
                        {request.recipientName}
                      </p>

                      <p className="mt-2 text-xs text-gray-400">
                        Requested by: {request.requesterName}
                      </p>
                    </td>

                    {/* Location */}
                    <td className="px-6 py-6">
                      <p className="text-sm text-gray-600">
                        {request.recipientUpazila}, {request.recipientDistrict}
                      </p>
                    </td>

                    {/* Blood group */}
                    <td className="px-6 py-6">
                      <span className="inline-flex rounded-md bg-[#fff0f0] px-3 py-2 font-bold text-[#bd4141]">
                        {request.bloodGroup}
                      </span>
                    </td>

                    {/* Date and time */}
                    <td className="px-6 py-6">
                      <p className="text-sm text-gray-700">
                        {formatDate(request.donationDate)}
                      </p>

                      <p className="mt-2 text-xs text-gray-400">
                        {request.donationTime}
                      </p>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-6">
                      <div>
                        <span
                          className={`inline-flex rounded-full px-3 py-2 text-xs font-semibold ${getStatusStyle(
                            request.status,
                          )}`}
                        >
                          {getStatusLabel(request.status)}
                        </span>

                        {request.status === "inprogress" && (
                          <p className="mt-2 text-xs text-gray-400">
                            Donor: {request.donorName || "Not assigned"}
                          </p>
                        )}

                        {request.status === "inprogress" &&
                          request.donorEmail && (
                            <p className="mt-1 text-xs text-gray-400">
                              {request.donorEmail}
                            </p>
                          )}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-6">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-xs font-medium">
                        <button
                          type="button"
                          onClick={() => handleView(request)}
                          className={actionClassName}
                        >
                          <Eye size={14} />
                          View
                        </button>

                        {checkRole &&
                        request.requesterEmail === session?.user.email ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleEdit(request)}
                              className={actionClassName}
                            >
                              <Pencil size={14} />
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDelete(request)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-sm text-[#bd7777] transition hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30"
                            >
                              <Trash2 size={14} />
                              Delete
                            </button>
                          </>
                        ) : (
                          <></>
                        )}

                        {checkRole !== true ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleEdit(request)}
                              className={actionClassName}
                            >
                              <Pencil size={14} />
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDelete(request)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-sm text-[#bd7777] transition hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30"
                            >
                              <Trash2 size={14} />
                              Delete
                            </button>
                          </>
                        ) : (
                          <></>
                        )}

                        {/* Done and Cancel only for In Progress */}
                        {request.status === "inprogress" && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleDone("done", request._id)}
                              className={actionClassName}
                            >
                              <Check size={14} />
                              Done
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleCancel("canceled", request._id)
                              }
                              className={actionClassName}
                            >
                              <X size={14} />
                              Cancel
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards are only needed on the full request pages. */}
          {!embedded && (
            <div className="space-y-4 p-4 lg:hidden">
              {visibleRequests.map((request, index) => (
                <div
                  key={request._id ?? index}
                  className="rounded-xl border border-gray-100 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {request.recipientName}
                      </h3>

                      <p className="mt-1 text-xs text-gray-400">
                        Requested by: {request.requesterName}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-2 text-xs font-semibold ${getStatusStyle(
                        request.status,
                      )}`}
                    >
                      {getStatusLabel(request.status)}
                    </span>
                  </div>

                  <div className="my-4 grid grid-cols-2 gap-4 border-y border-gray-100 py-4 text-sm">
                    <div>
                      <p className="text-xs text-gray-400">Location</p>
                      <p className="mt-1 text-gray-700">
                        {request.recipientUpazila}, {request.recipientDistrict}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Blood group</p>
                      <p className="mt-1 font-bold text-[#bd4141]">
                        {request.bloodGroup}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Date</p>
                      <p className="mt-1 text-gray-700">
                        {formatDate(request.donationDate)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Time</p>
                      <p className="mt-1 text-gray-700">
                        {request.donationTime}
                      </p>
                    </div>
                  </div>

                  {request.status === "inprogress" && (
                    <div className="mb-4 rounded-lg bg-blue-50 p-3">
                      <p className="text-xs font-semibold text-blue-700">
                        Donor: {request.donorName || "Not assigned"}
                      </p>

                      {request.donorEmail && (
                        <p className="mt-1 text-xs text-blue-600">
                          {request.donorEmail}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Mobile actions */}
                  <div className="flex flex-wrap gap-3 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => handleView(request)}
                      className={actionClassName}
                    >
                      <Eye size={14} />
                      View
                    </button>
                    
                    {checkRole &&
                    request.requesterEmail === session?.user.email ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleEdit(request)}
                          className={actionClassName}
                        >
                          <Pencil size={14} />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(request)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-sm text-red-500 transition hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30"
                        >
                          <Trash2 size={14} />
                          Delete
                        </button>
                      </>
                    ) : (
                      <></>
                    )}

                    {checkRole !== true ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleEdit(request)}
                          className={actionClassName}
                        >
                          <Pencil size={14} />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(request)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-sm text-red-500 transition hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30"
                        >
                          <Trash2 size={14} />
                          Delete
                        </button>
                      </>
                    ) : (
                      <></>
                    )}

                    {request.status === "inprogress" && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleDone("done", request._id)}
                          className={actionClassName}
                        >
                          <Check size={14} />
                          Done
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCancel("canceled", request._id)}
                          className={actionClassName}
                        >
                          <X size={14} />
                          Cancel
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Empty state */}
          {visibleRequests.length === 0 && (
            <div className="px-5 py-16 text-center">
              <p className="text-base font-semibold text-gray-700">
                No donation requests found
              </p>

              <p className="mt-2 text-sm text-gray-400">
                There are no requests in this category yet.
              </p>
            </div>
          )}

          {/* Server-side pagination (shadcn/ui) */}
          {meta && meta.totalPages > 1 && (
            <div className="border-t border-gray-100 px-5 py-4">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href={`${basePath}?page=${Math.max(1, meta.page - 1)}`}
                      aria-disabled={meta.page <= 1 || undefined}
                      tabIndex={meta.page <= 1 ? -1 : undefined}
                      className={
                        meta.page <= 1
                          ? "pointer-events-none opacity-50"
                          : undefined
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
          )}
        </div>
      </div>

      {dialogMode && selectedRequest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget && !isDeleting)
              closeDialog();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="request-dialog-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2
                  id="request-dialog-title"
                  className="text-xl font-semibold text-gray-900"
                >
                  {dialogMode === "view" && "Donation request details"}
                  {dialogMode === "edit" && "Edit donation request"}
                  {dialogMode === "delete" && "Delete donation request"}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {dialogMode === "view" &&
                    `Request for ${selectedRequest.recipientName}`}
                  {dialogMode === "edit" &&
                    "Update the request information below."}
                  {dialogMode === "delete" && "This action cannot be undone."}
                </p>
              </div>
              <button
                type="button"
                onClick={closeDialog}
                disabled={isDeleting}
                aria-label="Close dialog"
                className="rounded-md p-1 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800 disabled:opacity-50"
              >
                <X size={20} />
              </button>
            </div>

            {dialogMode === "view" && (
              <dl className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                {[
                  ["Recipient", selectedRequest.recipientName],
                  ["Blood group", selectedRequest.bloodGroup],
                  ["Requester", selectedRequest.requesterName],
                  ["Requester email", selectedRequest.requesterEmail],
                  ["District", selectedRequest.recipientDistrict],
                  ["Upazila", selectedRequest.recipientUpazila],
                  ["Hospital", selectedRequest.hospitalName],
                  ["Full address", selectedRequest.fullAddress],
                  ["Donation date", formatDate(selectedRequest.donationDate)],
                  ["Donation time", selectedRequest.donationTime],
                  ["Status", getStatusLabel(selectedRequest.status)],
                  ["Donor", selectedRequest.donorName || "Not assigned"],
                  ["Donor email", selectedRequest.donorEmail || "Not assigned"],
                  ["Request message", selectedRequest.requestMessage || "None"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                      {label}
                    </dt>
                    <dd className="mt-1 break-words text-sm text-gray-800">
                      {value}
                    </dd>
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <button
                    type="button"
                    onClick={closeDialog}
                    className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Close
                  </button>
                </div>
              </dl>
            )}

            {dialogMode === "edit" && editDraft && (
              <form onSubmit={handleSaveChanges} className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-1.5 text-sm font-medium text-gray-700">
                    Recipient name
                    <Input
                      value={editDraft.recipientName}
                      onChange={(event) =>
                        updateEditDraft({ recipientName: event.target.value })
                      }
                      required
                    />
                  </label>
                  <label className="space-y-1.5 text-sm font-medium text-gray-700">
                    Blood group
                    <select
                      value={editDraft.bloodGroup}
                      onChange={(event) =>
                        updateEditDraft({
                          bloodGroup: event.target.value as BloodGroup,
                        })
                      }
                      className="h-9 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm"
                    >
                      {bloodGroups.map((group) => (
                        <option key={group} value={group}>
                          {group}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="space-y-1.5 text-sm font-medium text-gray-700">
                    District
                    <Input
                      value={editDraft.recipientDistrict}
                      onChange={(event) =>
                        updateEditDraft({
                          recipientDistrict: event.target.value,
                        })
                      }
                      required
                    />
                  </label>
                  <label className="space-y-1.5 text-sm font-medium text-gray-700">
                    Upazila
                    <Input
                      value={editDraft.recipientUpazila}
                      onChange={(event) =>
                        updateEditDraft({
                          recipientUpazila: event.target.value,
                        })
                      }
                      required
                    />
                  </label>
                  <label className="space-y-1.5 text-sm font-medium text-gray-700 sm:col-span-2">
                    Hospital
                    <Input
                      value={editDraft.hospitalName}
                      onChange={(event) =>
                        updateEditDraft({ hospitalName: event.target.value })
                      }
                      required
                    />
                  </label>
                  <label className="space-y-1.5 text-sm font-medium text-gray-700 sm:col-span-2">
                    Full address
                    <Textarea
                      value={editDraft.fullAddress}
                      onChange={(event) =>
                        updateEditDraft({ fullAddress: event.target.value })
                      }
                      rows={2}
                      required
                    />
                  </label>
                  <label className="space-y-1.5 text-sm font-medium text-gray-700">
                    Donation date
                    <Input
                      type="date"
                      value={editDraft.donationDate}
                      onChange={(event) =>
                        updateEditDraft({ donationDate: event.target.value })
                      }
                      required
                    />
                  </label>
                  <label className="space-y-1.5 text-sm font-medium text-gray-700">
                    Donation time
                    <Input
                      type="time"
                      value={editDraft.donationTime}
                      onChange={(event) =>
                        updateEditDraft({ donationTime: event.target.value })
                      }
                      required
                    />
                  </label>
                  <label className="space-y-1.5 text-sm font-medium text-gray-700 sm:col-span-2">
                    Request message
                    <Textarea
                      value={editDraft.requestMessage}
                      onChange={(event) =>
                        updateEditDraft({ requestMessage: event.target.value })
                      }
                      rows={3}
                    />
                  </label>
                </div>
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeDialog}
                    className="rounded-lg border border-gray-200 cursor-pointer px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSave}
                    className="rounded-lg bg-[#c83f3f] px-4 py-2 cursor-pointer text-sm font-semibold text-white transition hover:bg-[#ad3030]"
                  >
                    {isSave ? "Saving....." : "Save Changes"}
                  </button>
                </div>
              </form>
            )}

            {dialogMode === "delete" && (
              <div>
                <p className="text-sm leading-6 text-gray-600">
                  Are you sure you want to delete the request for{" "}
                  <span className="font-semibold text-gray-900">
                    {selectedRequest.recipientName}
                  </span>
                  ?
                </p>
                <div className="mt-6 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeDialog}
                    disabled={isDeleting}
                    className="rounded-lg border cursor-pointer border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={confirmDelete}
                    disabled={isDeleting}
                    className="rounded-lg bg-red-600 cursor-pointer px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isDeleting ? "Deleting..." : "Confirm Delete"}
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};

export default AllRequestClient;
