// "use client";

import Link from "next/link";
import {
  ClipboardList,
  Droplets,
  HandCoins,
  PlusCircle,
  UserRound,
  Users,
} from "lucide-react";


import { getDonorRecestRequest, getRecestRequest, getTotalDonationRequestCount, getTotalDonorCount, getTotalFundingAmount } from "@/api/apiCallToBackend";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import AllRequestClient from "@/component/dashboardReleted/requestDetailsCard";

const cardsByRole = {
  donor: [
    {
      title: "Create Request",
      description: "Post a blood donation request for someone in need.",
      href: "/dashboard/create-request",
      icon: PlusCircle,
    },
    {
      title: "My Request",
      description: "Track and manage the requests you have created.",
      href: "/dashboard/my-request",
      icon: ClipboardList,
    },
    {
      title: "Funding",
      description: "Support life-saving care through community funding.",
      href: "/dashboard/funding",
      icon: HandCoins,
    },
    {
      title: "My Profile",
      description: "View your donor profile and account information.",
      href: "/dashboard/profile",
      icon: UserRound,
    },
  ],
  volunteer: [
    {
      title: "All Request",
      description: "Review donation requests and help coordinate support.",
      href: "/dashboard/all-request",
      icon: Droplets,
    },
    {
      title: "Create Request",
      description: "Create a new blood donation request.",
      href: "/dashboard/create-request",
      icon: PlusCircle,
    },
    {
      title: "Funding",
      description: "Monitor funding activity for the community.",
      href: "/dashboard/funding",
      icon: HandCoins,
    },
    {
      title: "My Profile",
      description: "View your volunteer profile and account information.",
      href: "/dashboard/profile",
      icon: UserRound,
    },
  ],
  admin: [
    {
      title: "All Request",
      description: "Manage all blood donation requests across the platform.",
      href: "/dashboard/all-request",
      icon: Droplets,
    },
    {
      title: "All Users",
      description: "View and manage donor, volunteer, and admin accounts.",
      href: "/dashboard/all-users",
      icon: Users,
    },
    {
      title: "Funding",
      description: "Review funding activity and community contributions.",
      href: "/dashboard/funding",
      icon: HandCoins,
    },
    {
      title: "My Profile",
      description: "View your admin profile and account information.",
      href: "/dashboard/profile",
      icon: UserRound,
    },
  ],
} as const;

export default async function DashboardOverviewPage() {
  const session = await auth.api.getSession({
    headers: await headers() 
})

  const role = ((session?.user as { role?: string } | undefined)?.role ||
    "donor") as keyof typeof cardsByRole;
  const userEmail = session?.user.email;
  const cards = cardsByRole[role] ?? cardsByRole.donor;
  const name = session?.user?.name?.split(" ")[0] || "there";

  const loadRecentRequest = async () => {
    if (role !== "donor") {
      const recentRequest= await getRecestRequest()
      return recentRequest
    }
    const donorRecentRequest = await getDonorRecestRequest(userEmail);
      return donorRecentRequest;
  };

  const totalDonor= await getTotalDonorCount()
  const totalDonationRequest= await getTotalDonationRequestCount()
  const totalFunding= await getTotalFundingAmount()
  const data = await loadRecentRequest();
  console.log(data, totalDonor, totalDonationRequest,totalFunding);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-border/80 bg-card p-6 shadow-sm">
        <p className="text-sm font-medium text-primary">Welcome back, {name}</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
          Dashboard overview
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          Manage blood donation requests, profile details, and funding activity
          from your {role} dashboard.
        </p>
      </section>

      <AllRequestClient data={data}/>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-3xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
            >
              <div className="flex size-11 items-center justify-center rounded-2xl bg-accent text-primary ring-1 ring-border/60">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {card.description}
              </p>
              <p className="mt-4 text-sm font-medium text-primary">
                Open {card.title.toLowerCase()} →
              </p>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
