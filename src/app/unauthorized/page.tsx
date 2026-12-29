import type { Metadata } from "next";
import { ShieldX } from "lucide-react";
import { StatusPage } from "@/components/status-page";

export const metadata: Metadata = {
  title: "Unauthorized",
};

export default function UnauthorizedPage() {
  return (
    <StatusPage
      code="403"
      title="Access unauthorized"
      description="You do not have permission to view this page. Return to the dashboard or sign in with an authorized account."
      icon={ShieldX}
      actionHref="/dashboard"
      actionLabel="Go to dashboard"
    />
  );
}
