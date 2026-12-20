import { getAllUser } from "@/api/apiCallToBackend";
import { Users } from "lucide-react";
import { AllUsersTable, type UserRow } from "./all-users-table";

type UsersResponse = UserRow[] | { data?: UserRow[]; users?: UserRow[] };

export default async function AllUsersPage() {
  const data = (await getAllUser()) as UsersResponse;
  const users = Array.isArray(data) ? data : data?.data ?? data?.users ?? [];

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-border/80 bg-card p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary ring-1 ring-border/60">
            <Users className="size-5" />
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              All users
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              Manage donors, volunteers, and admins from one place. This section
              is available to admins.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <AllUsersTable users={users} />
        </div>
      </section>
    </div>
  );
}
