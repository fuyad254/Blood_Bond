"use client";

import { useMemo, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { UpdateUser } from "@/api/apiCallToBackend";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import type { IPaginationMeta } from "@/type/pagination";

export type UserRow = {
  _id?: string;
  id?: string;
  name?: string;
  email?: string;
  avatar?: string;
  image?: string;
  role?: string;
  status?: string;
  bloodGroup?: string;
};

type StatusFilter = "all" | "active" | "blocked";

function getInitials(name?: string) {
  if (!name) return "U";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function formatLabel(value?: string) {
  if (!value) return "—";
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function statusStyles(status?: string) {
  if (status === "active") {
    return "bg-emerald-500/10 text-emerald-700 ring-emerald-600/20 dark:text-emerald-400";
  }
  if (status === "blocked") {
    return "bg-rose-500/10 text-rose-700 ring-rose-600/20 dark:text-rose-400";
  }
  return "bg-muted text-muted-foreground ring-border";
}

function roleStyles(role?: string) {
  if (role === "admin") {
    return "bg-primary/10 text-primary ring-primary/20";
  }
  if (role === "volunteer") {
    return "bg-amber-500/10 text-amber-700 ring-amber-600/20 dark:text-amber-400";
  }
  return "bg-sky-500/10 text-sky-700 ring-sky-600/20 dark:text-sky-400";
}

export function AllUsersTable({
  users,
  meta,
}: {
  users: UserRow[];
  meta?: IPaginationMeta;
}) {
  const [filter, setFilter] = useState<StatusFilter>("all");

  const filteredUsers = useMemo(() => {
    if (filter === "all") return users;
    return users.filter((user) => user.status === filter);
  }, [users, filter]);

  const router = useRouter();
  const updateUserRoleOrStatus = async (
    payload: { status: string } | { role: string },
    id: string | undefined,
    successMessage: string
  ) => {
    const toastId = toast.loading("Updating user...");
    try {
      const response = await UpdateUser(id, payload);
      if (!response) throw new Error("Update failed");

      toast.success(successMessage, { id: toastId });
      router.refresh();
    } catch {
      toast.error("Could not update user. Please try again.", { id: toastId });
    }
  };

  const handleBlock = (id: string | undefined) => {
    updateUserRoleOrStatus({ status: "blocked" }, id, "User blocked.");
  };
  const handleUnblock = (id: string | undefined) => {
    updateUserRoleOrStatus({ status: "active" }, id, "User unblocked.");
  };
  const handleMakeVolunteer = (id: string | undefined) => {
    updateUserRoleOrStatus({ role: "volunteer" }, id, "User is now a volunteer.");
  };
  const handleMakeAdmin = (id: string | undefined) => {
    updateUserRoleOrStatus({ role: "admin" }, id, "User is now an admin.");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {meta && filter === "all" ? (
          <p className="text-sm text-muted-foreground">
            {meta.total === 0
              ? "Total users: 0"
              : `Showing ${(meta.page - 1) * meta.limit + 1}–${Math.min(
                  meta.page * meta.limit,
                  meta.total,
                )} of ${meta.total} users`}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Total users:{" "}
            <span className="font-medium text-foreground">
              {filteredUsers.length}
            </span>
          </p>
        )}

        <div className="flex items-center gap-2">
          <label
            htmlFor="status-filter"
            className="text-sm font-medium text-foreground"
          >
            Status
          </label>
          <select
            id="status-filter"
            value={filter}
            onChange={(e) => setFilter(e.target.value as StatusFilter)}
            className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring/50 focus-visible:border-ring focus-visible:ring-3"
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-muted/40 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            <tr>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Blood Group</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredUsers.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-10 text-center text-sm text-muted-foreground"
                >
                  No users found.
                </td>
              </tr>
            ) : (
              filteredUsers.map((user, index) => {
                const key = user._id || user.id || user.email || String(index);
                const avatarSrc = user.avatar || user.image || "";

                return (
                  <tr key={key} className="bg-card align-middle">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar size="sm">
                          <AvatarImage
                            src={avatarSrc}
                            alt={user.name || "User avatar"}
                          />
                          <AvatarFallback>
                            {getInitials(user.name)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-foreground">
                          {user.name || "Unnamed user"}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {user.email || "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-foreground ring-1 ring-inset ring-border">
                        {user.bloodGroup || "—"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset",
                          roleStyles(user.role),
                        )}
                      >
                        {formatLabel(user.role)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset",
                          statusStyles(user.status),
                        )}
                      >
                        {formatLabel(user.status)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {user.status === "blocked" ? (
                          <Button
                            variant="outline"
                            size="xs"
                            className="cursor-pointer"
                            onClick={() => handleUnblock(user._id)}
                          >
                            Unblock
                          </Button>
                        ) : (
                          <Button
                            variant="outline"
                            size="xs"
                            className="text-rose-700 cursor-pointer hover:text-rose-700 dark:text-rose-400"
                            onClick={() => handleBlock(user._id)}
                          >
                            Block
                          </Button>
                        )}
                        <Button
                          variant="secondary"
                          className="cursor-pointer"
                          size="xs"
                          onClick={() => handleMakeVolunteer(user._id)}
                          disabled={
                            user.role === "volunteer" || user.role === "admin"
                          }
                        >
                          Make volunteer
                        </Button>
                        <Button
                          variant="secondary"
                          className="cursor-pointer"
                          size="xs"
                          onClick={() => handleMakeAdmin(user._id)}
                          disabled={user.role === "admin"}
                        >
                          Make admin
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
