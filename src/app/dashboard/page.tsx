import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { headers } from "next/headers";

import {
  getDonorRecestRequest,
  getRecestRequest,
  getTotalDonationRequestCount,
  getTotalDonorCount,
  getTotalFundingAmount,
} from "@/api/apiCallToBackend";
import AllRequestClient from "@/component/dashboardReleted/requestDetailsCard";
import DashboardHeader from "@/component/dashboardReleted/dashboard/dashboard-header";
import QuickActions from "@/component/dashboardReleted/dashboard/quick-actions";
import StatisticsCards from "@/component/dashboardReleted/dashboard/statistics-cards";

import { formatStatistic, readStatistic } from "@/lib/dashboard-stats";
import { auth } from "@/lib/auth";
import type { IDonation } from "@/type/donationRequest";

type DashboardRole = "donor" | "volunteer" | "admin";

async function safeLoad<T>(
  loader: () => Promise<T>,
  fallback: T,
): Promise<T> {
  try {
    return await loader();
  } catch (error) {
    if (error && typeof error === "object" && "digest" in error) {
      const digest = String(
        (error as { digest?: unknown }).digest ?? "",
      );

      if (digest.startsWith("NEXT_REDIRECT")) {
        throw error;
      }
    }

    return fallback;
  }
}

function DashboardSkeleton() {
  return (
    <div className="min-h-[70vh] bg-[#f8f8f6] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1400px] animate-pulse space-y-8">
        <div className="h-28 rounded-2xl bg-white" />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="h-36 rounded-2xl bg-white" />
          <div className="h-36 rounded-2xl bg-white" />
          <div className="h-36 rounded-2xl bg-white" />
        </div>

        <div className="h-96 rounded-2xl bg-white" />
      </div>
    </div>
  );
}

export default function DashboardOverviewPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const userRole = (session?.user as { role?: string } | undefined)?.role;

  const role: DashboardRole =
    userRole === "volunteer" || userRole === "admin"
      ? userRole
      : "donor";

  const name = session?.user?.name || "there";
  const email = session?.user?.email || "";
  const isStaff = role !== "donor";

  // Load data from database only.
  const [
    requestResult,
    donorCountResult,
    requestCountResult,
    fundingResult,
  ] = isStaff
    ? await Promise.all([
        safeLoad(
          async () => (await getRecestRequest()) as IDonation[],
          [] as IDonation[],
        ),
        safeLoad(getTotalDonorCount, null),
        safeLoad(getTotalDonationRequestCount, null),
        safeLoad(getTotalFundingAmount, null),
      ])
    : [
        await safeLoad(
          async () =>
            (await getDonorRecestRequest(email)) as IDonation[],
          [] as IDonation[],
        ),
        null,
        null,
        null,
      ];

  // Show only actual database requests.
  const requests: IDonation[] = Array.isArray(requestResult)
    ? requestResult
    : [];

  const requestsHref = isStaff
    ? "/dashboard/all-request"
    : "/dashboard/my-request";

  const showRequests = true;

  // Staff-only statistics.
  const statistics = {
    donors: formatStatistic(
      readStatistic(donorCountResult, [
        "count",
        "total",
        "totalDonor",
        "totalDonors",
        "donorCount",
      ]),
      "5",
    ),

    requests: formatStatistic(
      readStatistic(requestCountResult, [
        "count",
        "total",
        "totalDonationRequest",
        "totalDonationRequests",
        "requestCount",
      ]),
      "6",
    ),

    funding: `$${formatStatistic(
      readStatistic(fundingResult, [
        "totalFunding",
        "totalAmount",
        "amount",
        "total",
        "fundingAmount",
      ]),
      "4,100",
    )}`,
  };

  return (
    <div
      className="min-h-[calc(100vh-4rem)] bg-[#f8f8f6] px-4 py-8 sm:px-6 lg:px-8"
      style={{ fontFamily: "Inter, var(--font-sans)" }}
    >
      <div className="mx-auto w-full max-w-[1400px] space-y-8">

        <DashboardHeader
          name={name}
          role={role}
          email={email}
        />

        {/* Statistics are staff-only */}
        {isStaff && (
          <StatisticsCards
            donors={statistics.donors}
            funding={statistics.funding}
            requests={statistics.requests}
          />
        )}

        <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,3.5fr)_minmax(0,1fr)]">

          {/* Recent Requests */}
          {showRequests && (
            <section className="min-w-0 rounded-2xl border border-[#eeeeeb] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">

              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[2px] text-gray-400">
                    Community
                  </p>

                  <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-gray-900">
                    {isStaff ? "Recent requests" : "My recent requests"}
                  </h2>
                </div>

                <Link
                  href={requestsHref}
                  aria-label={
                    isStaff
                      ? "View all requests"
                      : "View my all requests"
                  }
                  className="inline-flex items-center gap-1.5 self-start rounded-lg px-2 py-1.5 text-sm font-semibold text-[#c83f3f] transition hover:bg-[#fff0f0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c83f3f]/30 sm:self-auto"
                >
                  View all
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              {requests.length > 0 ? (
                <AllRequestClient
                  data={requests}
                  embedded
                  showFilters={false}
                  limit={3}
                />
              ) : (
                <div className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 bg-gray-50/50 px-4 text-center">
                  <h3 className="text-base font-semibold text-gray-700">
                    No requests found
                  </h3>

                  <p className="mt-2 max-w-sm text-sm text-gray-500">
                    There are currently no donation requests available.
                    New requests will appear here when added.
                  </p>
                </div>
              )}

            </section>
          )}

          <QuickActions
            browseHref={requestsHref}
            profileHref="/dashboard/profile"
          />

        </div>
      </div>
    </div>
  );
}
