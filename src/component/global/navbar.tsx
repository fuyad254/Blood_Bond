"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Droplets,
  LayoutDashboard,
  LogOut,
  Menu,
  UserRound,
  Wallet,
} from "lucide-react";
import { toast } from "react-hot-toast";

import logo from "@/assets/Blood Bond Donation App Logo.png";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

type NavLink = {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  signedInOnly?: boolean;
};

const navLinks: NavLink[] = [
  { name: "Donation Requests", href: "/donation-requests", icon: Droplets },
  { name: "Find a Donor", href: "/find-donor", icon: UserRound },
  {
    name: "Funding",
    href: "/dashboard/funding",
    icon: Wallet,
    signedInOnly: true,
  },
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

function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Blood Bond home"
      className={cn(
        "-ml-1.5 flex shrink-0 items-center rounded-xl p-1.5 transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
        compact && "ml-0 p-0 hover:bg-transparent"
      )}
    >
      <Image
        width={150}
        height={110}
        src={logoSource}
        alt="Blood Bond"
        priority
      />
    </Link>
  );
}

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);

  const isSignedIn = !!session?.user;
  const displayName = session?.user?.name || "Donor";
  const displayEmail = session?.user?.email || "Welcome back";
  const avatarSource =
    (session?.user as { avatar?: string | null; image?: string | null } | undefined)
      ?.avatar ||
    session?.user?.image ||
    "";
  const visibleLinks = navLinks.filter(
    (link) => !link.signedInOnly || isSignedIn
  );

  const isActive = (href: string) => pathname === href;

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await authClient.signOut();
      toast.success("You have been signed out.");
      router.push("/sign-in");
      router.refresh();
    } catch {
      toast.error("Could not sign out. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  return (
    <nav
      aria-label="Main navigation"
      className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/55 shadow-sm backdrop-blur-2xl backdrop-saturate-150 supports-[backdrop-filter]:bg-background/45"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-80"
      />

      <div className="mx-auto flex h-20 container items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {visibleLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                isActive(link.href)
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-accent/70 hover:text-foreground"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 lg:flex">
          {isPending ? (
            <div className="h-9 w-24 animate-pulse rounded-full bg-muted" />
          ) : !isSignedIn ? (
            <>
              <Button
                asChild
                variant="ghost"
                size="lg"
                className="rounded-full px-5 text-muted-foreground hover:text-primary"
              >
                <Link href="/sign-in">Sign In</Link>
              </Button>

              <Button
                asChild
                size="lg"
                className="rounded-full px-6 shadow-[0_10px_24px_-12px_var(--primary)]"
              >
                <Link href="/sign-up">Join As A Donor</Link>
              </Button>
            </>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="lg"
                  aria-label="Open account menu"
                  className="gap-1.5 rounded-full px-2 pr-2.5 ring-1 ring-border/70 hover:bg-accent"
                >
                  <Avatar className="size-8">
                    <AvatarImage src={avatarSource} alt={displayName} />
                    <AvatarFallback className="bg-accent text-xs font-semibold text-accent-foreground">
                      {getInitials(displayName, displayEmail)}
                    </AvatarFallback>
                  </Avatar>
                  <ChevronDown className="text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className="w-64 rounded-xl p-2 shadow-xl ring-1 ring-border/70"
              >
                <DropdownMenuLabel className="px-2 py-2.5">
                  <div className="flex items-center gap-3">
                    <Avatar size="lg">
                      <AvatarImage src={avatarSource} alt={displayName} />
                      <AvatarFallback className="bg-accent font-semibold text-accent-foreground">
                        {getInitials(displayName, displayEmail)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {displayName}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {displayEmail}
                      </p>
                    </div>
                  </div>
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                <DropdownMenuItem asChild className="px-3 py-2">
                  <Link href="/dashboard">
                    <LayoutDashboard />
                    Dashboard
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  variant="destructive"
                  className="px-3 py-2"
                  onSelect={handleLogout}
                  disabled={isLoggingOut}
                >
                  <LogOut />
                  {isLoggingOut ? "Logging out..." : "Log out"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {/* Mobile navigation */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              aria-label="Open navigation menu"
              className="rounded-full ring-1 ring-border/70 lg:hidden"
            >
              <Menu />
            </Button>
          </SheetTrigger>

          <SheetContent
            side="right"
            className="flex w-[min(88vw,22rem)] flex-col gap-0 border-l-border bg-background p-0"
          >
            <SheetHeader className="border-b border-border/70 p-5 pr-14">
              <BrandLogo compact />
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <SheetDescription className="sr-only">
                Browse donation requests, find a donor, and manage your account.
              </SheetDescription>
            </SheetHeader>

            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-3 py-5">
              <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Explore
              </p>
              <div className="space-y-1">
                {visibleLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors",
                        isActive(link.href)
                          ? "bg-accent text-accent-foreground"
                          : "text-foreground/80 hover:bg-accent/70 hover:text-foreground"
                      )}
                    >
                      <link.icon
                        className={cn(
                          "size-4.5",
                          isActive(link.href)
                            ? "text-primary"
                            : "text-muted-foreground"
                        )}
                      />
                      {link.name}
                      {isActive(link.href) && (
                        <span className="ml-auto size-1.5 rounded-full bg-primary" />
                      )}
                    </Link>
                  </SheetClose>
                ))}
              </div>
            </nav>

            <SheetFooter className="gap-2 border-t border-border/70 p-4">
              {isPending ? (
                <div className="h-11 w-full animate-pulse rounded-full bg-muted" />
              ) : !isSignedIn ? (
                <>
                  <SheetClose asChild>
                    <Link
                      href="/sign-in"
                      className={buttonVariants({
                        variant: "outline",
                        size: "lg",
                        className: "w-full rounded-full",
                      })}
                    >
                      Sign In
                    </Link>
                  </SheetClose>

                  <SheetClose asChild>
                    <Link
                      href="/sign-up"
                      className={buttonVariants({
                        size: "lg",
                        className: "w-full rounded-full",
                      })}
                    >
                      Join As A Donor
                    </Link>
                  </SheetClose>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-3 rounded-xl bg-accent/60 p-3">
                    <Avatar size="lg">
                      <AvatarImage src={avatarSource} alt={displayName} />
                      <AvatarFallback className="bg-background font-semibold text-accent-foreground">
                        {getInitials(displayName, displayEmail)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {displayName}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {displayEmail}
                      </p>
                    </div>
                  </div>

                  <SheetClose asChild>
                    <Link
                      href="/dashboard"
                      className={buttonVariants({
                        size: "lg",
                        className: "w-full rounded-full",
                      })}
                    >
                      <LayoutDashboard />
                      Dashboard
                    </Link>
                  </SheetClose>

                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full rounded-full text-destructive hover:text-destructive"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                  >
                    <LogOut />
                    {isLoggingOut ? "Logging out..." : "Log out"}
                  </Button>
                </>
              )}
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};

export default Navbar;
