import { getDonationOnPublic } from "@/api/apiCallToBackend";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { IDonation } from "@/type/donationRequest";
import { ArrowUpRight, CalendarDays, Clock, Droplets, MapPin } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donation Requests",
  description: "Browse open blood donation requests and find people who need support.",
};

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

const RequestsFallback = () => (
  <div className="rounded-2xl border border-border/70 bg-card/80 px-6 py-14 shadow-sm">
    <LoadingSpinner
      label="Loading donation requests..."
      description="Finding people who need your support"
    />
  </div>
);

const DonationRequests = async () => {
  const donations = await getDonationOnPublic();

  if (donations.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-card px-6 py-16 text-center shadow-sm">
        <Droplets className="mx-auto size-10 text-muted-foreground/50" />
        <h2 className="mt-4 text-lg font-semibold text-foreground">
          No open requests right now
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Please check back soon. New donation requests appear here as they are
          created.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
        {donations.map((request, index) => (
          <article
            key={request._id ?? index}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            {/* Card Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="truncate font-semibold text-foreground">
                  {request.recipientName}
                </h2>

                <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="size-3.5 shrink-0" />
                  <span className="truncate">{getLocation(request)}</span>
                </p>
              </div>

              <span className="shrink-0 rounded-lg bg-primary/10 px-3 py-1.5 text-sm font-bold text-primary">
                {request.bloodGroup}
              </span>
            </div>

            {/* Divider */}
            <div className="my-4 border-t border-border" />

            {/* Donation Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                  <CalendarDays className="size-4 text-muted-foreground" />
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">Donation Date</p>
                  <p className="mt-0.5 text-sm font-medium text-foreground">
                    {formatDate(request.donationDate)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                  <Clock className="size-4 text-muted-foreground" />
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">Donation Time</p>
                  <p className="mt-0.5 text-sm font-medium text-foreground">
                    {request.donationTime}
                  </p>
                </div>
              </div>
            </div>

            {/* Action */}
            <div className="mt-5 border-t border-border pt-4">
              <ViewButton id={request._id} />
            </div>
          </article>
        ))}
      </div>
    </>
  );
};

const page = () => {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] text-primary">
          <Droplets className="size-4" />
          Blood Bond
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Find a Donation Request
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
          Browse open donation requests and view the full details of the people
          who need blood.
        </p>
      </header>

      <Suspense fallback={<RequestsFallback />}>
        <DonationRequests />
      </Suspense>
    </main>
  );
};

export default page;
