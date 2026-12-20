import { getAllUser } from "@/api/apiCallToBackend";
import { Users } from "lucide-react";

export default async function AllUsersPage() {

  const user= await getAllUser()
  console.log(user);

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

        <div className="mt-6 overflow-hidden rounded-2xl border border-border">
          <div className="grid grid-cols-4 gap-4 border-b border-border bg-muted/40 px-4 py-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            <span>Name</span>
            <span>Email</span>
            <span>Role</span>
            <span>Status</span>
          </div>
          <div className="px-4 py-6 text-sm text-muted-foreground">
            No users to display yet.
          </div>
        </div>
      </section>
    </div>
  );
}
