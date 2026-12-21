import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";

type DashboardHeaderProps = {
  name: string;
  role: "donor" | "volunteer" | "admin";
  email: string;
};

export default function DashboardHeader({
  name,
  role,
}: DashboardHeaderProps) {
  const isStaff = role !== "donor";

  return (
    <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-[3px] text-gray-400">
          Your dashboard
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-[2.5rem] sm:leading-tight">
          WellCome, {name} <span className="text-[#c83f3f]">✳</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
          {isStaff
            ? "Here's what's happening in your blood donation community."
            : "Here's what's happening with your recent blood donation requests."}
        </p>
      </div>

            <Link href={"/dashboard/create-request"}>
      <Button
          
          className="h-12 w-full gap-2 cursor-pointer rounded-xl bg-[#c83f3f] px-6 text-sm font-semibold text-white shadow-[0_8px_18px_-10px_rgba(200,63,63,0.8)] transition hover:bg-[#ad3030] sm:w-auto"
          >
          <Plus className="size-4" aria-hidden="true" />
          New request
        </Button>
          </Link>
    </header>
  );
}
