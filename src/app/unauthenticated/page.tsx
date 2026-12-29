import type { Metadata } from "next";
import { LockKeyhole } from "lucide-react";
import { StatusPage } from "@/components/status-page";

export const metadata: Metadata = {
  title: "Sign In Required",
};

export default function UnauthenticatedPage() {
  return (
    <StatusPage
      code="401"
      title="Authentication required"
      description="Please sign in to continue. Your session may have expired or you may not be signed in yet."
      icon={LockKeyhole}
      actionHref="/sign-in"
      actionLabel="Sign in"
    />
  );
}
