"use client";

import { useMemo, useState } from "react";
import { Plus, Eye, Pencil, Trash2, Check, X } from "lucide-react";
import { IDonation, IDonationStatus } from "@/type/donationRequest";
import Link from "next/link";
import { deleteDonation, updateDonationReuestStatus } from "@/api/apiCallToBackend";
import { useRouter } from "next/navigation";

interface AllRequestClientProps {
  data: IDonation[];
}

type FilterStatus = "all" | IDonationStatus;

const filters: { label: string; value: FilterStatus }[] = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "In progress", value: "inprogress" },
  { label: "Done", value: "done" },
  { label: "Canceled", value: "canceled" },
];

const AllRequestClient = ({ data }: AllRequestClientProps) => {
  const [activeFilter, setActiveFilter] = useState<FilterStatus>("all");

  // Filter requests by status
  const filteredRequests = useMemo(() => {
    if (activeFilter === "all") return data;

    return data.filter((request) => request.status === activeFilter);
  }, [data, activeFilter]);

  // Action handlers

  const router= useRouter()
  const handleActions = async (id:string | undefined, statusData: string,) => {
    const status = {status: statusData}
    const result = await updateDonationReuestStatus(id, status)
    console.log(result);
    router.refresh()
  };

  const handleView = (request: IDonation) => {
    console.log("View request:", request);
  };

  const handleEdit = (request: IDonation) => {
    console.log("Edit request:", request);
  };

  const handleDelete = async(id:string|undefined) => {
    const result= await deleteDonation(id)
    if(result){

        router.refresh()
    }

  };

  const handleDone = (status:string , id:string | undefined) => {
    handleActions(id, status);
  };

  const handleCancel = (status:string, id:string | undefined) => {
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

  return (
    <div className="min-h-screen bg-[#f8f8f6] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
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
              className="inline-flex items-center cursor-pointer justify-center gap-2 rounded-lg bg-[#c83f3f] px-6 py-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#ad3030]"
            >
              <Plus size={18} />
              New request
            </button>
          </Link>
        </div>

        {/* Requests container */}
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
          {/* Filters */}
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

            <p className="text-sm text-gray-400">
              {filteredRequests.length}{" "}
              {filteredRequests.length === 1 ? "request" : "requests"}
            </p>
          </div>

          {/* Desktop table */}
          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[1050px] border-collapse text-left">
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
                {filteredRequests.map((request, index) => (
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
                        {request.hospitalName}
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
                          className="inline-flex items-center cursor-pointer gap-1 text-gray-500 transition hover:text-blue-600"
                        >
                          <Eye size={14} />
                          View
                        </button>

                        <button
                          type="button"
                          onClick={() => handleEdit(request)}
                          className="inline-flex items-center cursor-pointer gap-1 text-gray-500 transition hover:text-blue-600"
                        >
                          <Pencil size={14} />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(request._id)}
                          className="inline-flex items-center cursor-pointer gap-1 text-[#bd7777] transition hover:text-red-600"
                        >
                          <Trash2 size={14} />
                          Delete
                        </button>

                        {/* Done and Cancel only for In Progress */}
                        {request.status === "inprogress" && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleDone("done", request._id)}
                              className="inline-flex items-center cursor-pointer gap-1 text-gray-500 transition hover:text-emerald-600"
                            >
                              <Check size={14} />
                              Done
                            </button>

                            <button
                              type="button"
                              onClick={() => handleCancel("cancel" , request._id)}
                              className="inline-flex items-center cursor-pointer gap-1 text-gray-500 transition hover:text-red-600"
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

          {/* Mobile cards */}
          <div className="space-y-4 p-4 lg:hidden">
            {filteredRequests.map((request, index) => (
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
                      {request.hospitalName}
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
                    <p className="mt-1 text-gray-700">{request.donationTime}</p>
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
                    className="inline-flex items-center gap-1 text-gray-500 hover:text-blue-600"
                  >
                    <Eye size={14} />
                    View
                  </button>

                  <button
                    type="button"
                    onClick={() => handleEdit(request)}
                    className="inline-flex items-center gap-1 text-gray-500 hover:text-blue-600"
                  >
                    <Pencil size={14} />
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(request._id)}
                    className="inline-flex items-center gap-1 text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>

                  {request.status === "inprogress" && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleDone("done" , request._id)}
                        className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700"
                      >
                        <Check size={14} />
                        Done
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCancel("cancel" , request._id)}
                        className="inline-flex items-center gap-1 text-red-500 hover:text-red-700"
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

          {/* Empty state */}
          {filteredRequests.length === 0 && (
            <div className="px-5 py-16 text-center">
              <p className="text-base font-semibold text-gray-700">
                No donation requests found
              </p>

              <p className="mt-2 text-sm text-gray-400">
                There are no requests in this category yet.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllRequestClient;
