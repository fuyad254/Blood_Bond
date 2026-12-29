import type { Metadata } from "next";
import { SearchX } from "lucide-react";
import { StatusPage } from "@/components/status-page";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <StatusPage
      code="404"
      title="Page not found"
      description="The page you are looking for may have moved, been removed, or never existed."
      icon={SearchX}
    />
  );
}
