import { Droplets } from "lucide-react";

type LoadingSpinnerProps = {
  label?: string;
  description?: string;
  className?: string;
};

/** Animated blood-drop spinner with pulsing rings and bouncing dots. */
export function LoadingSpinner({
  label = "Loading...",
  description,
  className = "",
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className={`flex flex-col items-center justify-center gap-4 text-center ${className}`}
    >
      <div className="relative flex size-16 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-primary/15 [animation-duration:2s]" />
        <span className="absolute inset-0 rounded-full border-2 border-primary/15" />
        <span className="absolute inset-0 animate-spin rounded-full border-[3px] border-primary/15 border-t-primary [animation-duration:0.85s]" />
        <Droplets className="size-6 animate-pulse text-primary [animation-duration:1.4s]" />
      </div>

      <div className="space-y-1">
        <p className="text-sm font-semibold text-foreground">{label}</p>
        {description ? (
          <p className="text-xs text-muted-foreground">{description}</p>
        ) : null}
      </div>

      <div className="flex items-center gap-1.5" aria-hidden="true">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="size-1.5 animate-bounce rounded-full bg-primary/70"
            style={{ animationDelay: `${dot * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}

type LoadingPanelProps = LoadingSpinnerProps & {
  /** Optional animated placeholder layout shown below the spinner. */
  skeleton?: "cards" | "table" | "none";
};

/** Full-section loading state: animated spinner plus shimmering placeholders. */
export function LoadingPanel({
  skeleton = "cards",
  ...spinnerProps
}: LoadingPanelProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border/70 bg-card/80 px-6 py-10 shadow-sm">
        <LoadingSpinner {...spinnerProps} />
      </div>

      {skeleton === "cards" ? (
        <div
          aria-hidden="true"
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="h-64 animate-pulse rounded-2xl border border-border/60 bg-muted/40 [animation-duration:1.4s]"
            />
          ))}
        </div>
      ) : null}

      {skeleton === "table" ? (
        <div
          aria-hidden="true"
          className="space-y-3 rounded-2xl border border-border/60 bg-card/60 p-6"
        >
          <div className="h-8 w-full animate-pulse rounded-lg bg-muted/60 [animation-duration:1.4s]" />
          {[0, 1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-12 animate-pulse rounded-lg bg-muted/40 [animation-duration:1.4s]"
              style={{ animationDelay: `${item * 0.08}s` }}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
