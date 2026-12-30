"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCcw } from "lucide-react";
import { toast } from "react-hot-toast";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    toast.error("We couldn't load this data. Please try again.", {
      id: "route-error",
    });
  }, []);

  return (
    <main className="flex min-h-[70svh] items-center justify-center px-4 py-16">
      <section className="w-full max-w-lg rounded-3xl border border-destructive/20 bg-card p-8 text-center shadow-xl sm:p-10">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
          <AlertTriangle className="size-8" />
        </div>
        <p className="mt-5 text-sm font-bold tracking-[0.3em] text-destructive">DATA ERROR</p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground">We could not load this data</h1>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Something went wrong while loading the requested information. Please try again.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          <RefreshCcw className="size-4" />
          Try again
        </button>
      </section>
    </main>
  );
}
