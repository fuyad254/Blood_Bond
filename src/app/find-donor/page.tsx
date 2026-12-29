import { getDonorsBySearch } from "@/api/apiCallToBackend";
import DonorSearchForm from "@/component/findDonor/donor-search-form";
import {
    parseDonorSearchQuery,
    type DonorSearchParams,
} from "@/component/findDonor/donor-search-query";
import type { IDonation } from "@/type/donationRequest";
import { ArrowUpRight, CalendarDays, Droplets, MapPin } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find a Donor",
  description: "Search for blood donors by blood group and location.",
};

export const instant = false;

const filterKeys = ["bloodGroup", "district", "upazila"] as const;

const formatDate = (value: string | Date) => {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "Date not set";
    }

    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const getLocation = (request: IDonation) =>
    [request.recipientUpazila, request.recipientDistrict]
        .filter(Boolean)
        .join(", ") || "Location not set";

const ViewButton = ({ id }: { id?: string }) => {
    if (!id) {
        return (
            <span className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-muted-foreground opacity-60">
                View
                <ArrowUpRight className="size-3.5" />
            </span>
        );
    }

    return (
        <Link
            href={`/donation-requests/${encodeURIComponent(id)}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground transition hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
            View
            <ArrowUpRight className="size-3.5" />
        </Link>
    );
};

const FindDonorPage = async ({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
    const search = await searchParams;

    const apiParams = new URLSearchParams();
    filterKeys.forEach((key) => {
        const value = search[key];

        if (Array.isArray(value)) {
            value.forEach((item) => {
                if (item.trim()) apiParams.append(key, item.trim());
            });
            return;
        }

        if (typeof value === "string" && value.trim()) {
            apiParams.set(key, value.trim());
        }
    });

    const query = apiParams.toString();
    const hasActiveFilters = filterKeys.some((key) => {
        const value = search[key];
        if (Array.isArray(value)) return value.length > 0;
        return typeof value === "string" && value.trim().length > 0;
    });

    // Load data only when the search button is clicked (i.e. filters are present).
    const donations: IDonation[] = hasActiveFilters
        ? await getDonorsBySearch(query)
        : [];

    const initialQuery = parseDonorSearchQuery(search as DonorSearchParams);

    return (
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
            <header className="mb-8">
                <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] text-primary">
                    <Droplets className="size-4" />
                    Blood Bond
                </p>
                <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    Find a Donor
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                    Search for blood donors by blood group and location. Results
                    appear below once you run a search.
                </p>
            </header>

            <DonorSearchForm initialQuery={initialQuery} />

            {hasActiveFilters && (
                <section className="mt-8">
                    {donations.length === 0 ? (
                        <div className="rounded-2xl border border-border bg-card px-6 py-16 text-center shadow-sm">
                            <Droplets className="mx-auto size-10 text-muted-foreground/50" />
                            <h2 className="mt-4 text-lg font-semibold text-foreground">
                                No donors found
                            </h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                No donation requests matched your search. Try
                                adjusting the filters.
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* Tabular view on larger screens */}
                            <div className="hidden overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:block">
                                <table className="w-full border-collapse text-left">
                                    <thead>
                                        <tr className="border-b border-border bg-muted/40 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                            <th className="px-6 py-5">Recipient name</th>
                                            <th className="px-6 py-5">Location</th>
                                            <th className="px-6 py-5">Blood group</th>
                                            <th className="px-6 py-5">Date</th>
                                            <th className="px-6 py-5">Time</th>
                                            <th className="px-6 py-5 text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {donations.map((request, index) => (
                                            <tr
                                                key={request._id ?? index}
                                                className="border-b border-border/70 transition last:border-0 hover:bg-muted/30"
                                            >
                                                <td className="px-6 py-5 font-semibold text-foreground">
                                                    {request.recipientName}
                                                </td>
                                                <td className="px-6 py-5 text-sm text-muted-foreground">
                                                    {getLocation(request)}
                                                </td>
                                                <td className="px-6 py-5">
                                                    <span className="inline-flex rounded-lg bg-primary/10 px-3 py-1.5 text-sm font-bold text-primary">
                                                        {request.bloodGroup}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-5 text-sm text-foreground">
                                                    {formatDate(request.donationDate)}
                                                </td>
                                                <td className="px-6 py-5 text-sm text-muted-foreground">
                                                    {request.donationTime}
                                                </td>
                                                <td className="px-6 py-5 text-right">
                                                    <ViewButton id={request._id} />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Card view on smaller screens */}
                            <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
                                {donations.map((request, index) => (
                                    <article
                                        key={request._id ?? index}
                                        className="rounded-2xl border border-border bg-card p-5 shadow-sm"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <h2 className="font-semibold text-foreground">
                                                    {request.recipientName}
                                                </h2>
                                                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                                                    <MapPin className="size-3.5" />
                                                    {getLocation(request)}
                                                </p>
                                            </div>
                                            <span className="shrink-0 rounded-lg bg-primary/10 px-3 py-1.5 text-sm font-bold text-primary">
                                                {request.bloodGroup}
                                            </span>
                                        </div>

                                        <div className="my-4 grid grid-cols-2 gap-3 border-y border-border py-4 text-sm">
                                            <div className="flex items-start gap-2">
                                                <CalendarDays className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                                                <div>
                                                    <p className="text-xs text-muted-foreground">
                                                        Date
                                                    </p>
                                                    <p className="mt-0.5 text-foreground">
                                                        {formatDate(request.donationDate)}
                                                    </p>
                                                </div>
                                            </div>
                                            <div>
                                                <p className="text-xs text-muted-foreground">
                                                    Time
                                                </p>
                                                <p className="mt-0.5 text-foreground">
                                                    {request.donationTime}
                                                </p>
                                            </div>
                                        </div>

                                        <ViewButton id={request._id} />
                                    </article>
                                ))}
                            </div>
                        </>
                    )}
                </section>
            )}
        </main>
    );
};

export default FindDonorPage;
