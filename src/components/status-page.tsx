import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft, Home } from "lucide-react";

import logo from "@/assets/Blood Bond Donation App Logo.png";

type StatusPageProps = {
  code: string;
  title: string;
  description: string;
  icon: LucideIcon;
  actionHref?: string;
  actionLabel?: string;
};

export function StatusPage({
  code,
  title,
  description,
  icon: Icon,
  actionHref = "/",
  actionLabel = "Back to home",
}: StatusPageProps) {
  return (
    <main className="flex min-h-[70svh] items-center justify-center px-4 py-16">
      <section className="w-full max-w-lg rounded-3xl border border-border bg-card p-8 text-center shadow-xl shadow-primary/5 sm:p-10">
        <Link href="/" aria-label="Blood Bond home" className="inline-flex">
          <Image src={logo} alt="Blood Bond" width={88} height={88} priority />
        </Link>
        <div className="mx-auto mt-5 flex size-16 items-center justify-center rounded-2xl bg-accent text-primary">
          <Icon className="size-8" />
        </div>
        <p className="mt-5 text-sm font-bold tracking-[0.3em] text-primary">{code}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">{title}</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-muted-foreground">
          {description}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href={actionHref}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            {actionHref === "/" ? <Home className="size-4" /> : <ArrowLeft className="size-4" />}
            {actionLabel}
          </Link>
          {actionHref !== "/" && (
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition hover:bg-accent"
            >
              <Home className="size-4" />
              Home
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}
