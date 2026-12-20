"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ClipboardList,
  Droplets,
  HandCoins,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  Shield,
  UserRound,
  Users,
} from "lucide-react";

import logo from "@/assets/Blood Bond Donation App Logo.png";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  roles?: Array<"donor" | "volunteer" | "admin">;
};

const navItems: NavItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Create Request", href: "/dashboard/create-request", icon: PlusCircle },
  {
    label: "My Request",
    href: "/dashboard/my-request",
    icon: ClipboardList,
    roles: ["donor"],
  },
  {
    label: "All Request",
    href: "/dashboard/all-request",
    icon: Droplets,
    roles: ["admin", "volunteer"],
  },
  {
    label: "All Users",
    href: "/dashboard/all-users",
    icon: Users,
    roles: ["admin"],
  },
  { label: "Funding", href: "/dashboard/funding", icon: HandCoins },
  { label: "My Profile", href: "/dashboard/profile", icon: UserRound },
];

const logoSource = typeof logo === "string" ? logo : logo.src;

function getInitials(name?: string | null, email?: string | null) {
  const source = name || email || "Blood Bond";
  return source
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function getRouteLabel(pathname: string) {
  const item = navItems.find((navItem) => navItem.href === pathname);
  if (item) return item.label;
  const segment = pathname.split("/").filter(Boolean).pop();
  if (!segment) return "Dashboard";
  return segment
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);

  React.useEffect(() => {
    if (!isPending && !session?.user) {
      router.push("/sign-in");
    }
  }, [isPending, session, router]);

  const role = ((session?.user as { role?: string } | undefined)?.role ||
    "donor") as "donor" | "volunteer" | "admin";

  const visibleItems = navItems.filter(
    (item) => !item.roles || item.roles.includes(role)
  );

  const currentRoute = getRouteLabel(pathname);
  const displayName = session?.user?.name || "User";
  const displayEmail = session?.user?.email || "";
  const avatarSource =
    (session?.user as { avatar?: string | null; image?: string | null } | undefined)
      ?.avatar ||
    session?.user?.image ||
    "";

  React.useEffect(() => {
    if (isPending || !session?.user) return;
    const currentItem = navItems.find((item) => item.href === pathname);
    if (currentItem?.roles && !currentItem.roles.includes(role)) {
      router.replace("/dashboard");
    }
  }, [isPending, session, pathname, role, router]);

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await authClient.signOut();
      router.push("/sign-in");
      router.refresh();
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (isPending) {
    return (
      <div className="flex min-h-[calc(100svh-0px)] items-center justify-center bg-background">
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 text-sm text-muted-foreground shadow-sm">
          <span className="size-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          Loading dashboard...
        </div>
      </div>
    );
  }

  if (!session?.user) {
    return null;
  }

  return (
    <div className="min-h-svh bg-muted/30">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
        <div className="flex h-18 items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src={logoSource}
              alt="Blood Bond"
              width={44}
              height={44}
              className="size-11 rounded-xl object-contain"
              priority
            />
            <div className="min-w-0">
              <p className="text-base font-semibold tracking-tight text-foreground">
                Blood Bond
              </p>
              <p className="text-xs text-muted-foreground">
                Donation & funding dashboard
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground sm:flex">
              <Shield className="size-4 text-primary" />
              <span className="capitalize">{role}</span>
              <span className="text-border">/</span>
              <span className="font-medium text-foreground">{currentRoute}</span>
            </div>

            <div className="hidden items-center gap-3 rounded-full border border-border bg-card py-1.5 pr-3 pl-1.5 sm:flex">
              <Avatar className="size-8">
                <AvatarImage src={avatarSource} alt={displayName} />
                <AvatarFallback className="bg-accent text-xs font-semibold text-accent-foreground">
                  {getInitials(displayName, displayEmail)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="max-w-32 truncate text-sm font-medium text-foreground">
                  {displayName}
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="rounded-full"
              onClick={handleLogout}
              disabled={isLoggingOut}
            >
              <LogOut />
              <span className="hidden sm:inline">
                {isLoggingOut ? "Logging out..." : "Logout"}
              </span>
            </Button>
          </div>
        </div>

        <div className="border-t border-border/70 px-4 py-2 sm:hidden">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="size-4 text-primary" />
            <span className="capitalize">{role}</span>
            <span className="text-border">/</span>
            <span className="font-medium text-foreground">{currentRoute}</span>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1600px] gap-0 lg:gap-6 lg:px-6 lg:py-6">
        <aside className="hidden w-72 shrink-0 lg:block">
          <div className="sticky top-24 rounded-3xl border border-border/80 bg-card p-4 shadow-sm">
            <div className="mb-4 rounded-2xl bg-accent/60 p-4">
              <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                Dashboard
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">
                {displayName}
              </p>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">
                {displayEmail}
              </p>
            </div>

            <nav aria-label="Dashboard navigation" className="space-y-1">
              {visibleItems.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-primary text-primary-foreground shadow-[0_10px_24px_-14px_var(--primary)]"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                  >
                    <Icon className="size-4.5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="border-b border-border/70 bg-background px-4 py-3 lg:hidden">
            <nav
              aria-label="Dashboard navigation"
              className="flex gap-2 overflow-x-auto pb-1"
            >
              {visibleItems.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Icon className="size-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <main className="p-4 sm:p-6 lg:p-0">
            <div className="mb-5 hidden lg:block">
              <p className="text-sm text-muted-foreground">Dashboard</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                {currentRoute}
              </h1>
            </div>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
