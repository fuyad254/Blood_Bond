import { cn } from "@/lib/utils";
import { Reveal } from "./motion";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-[#FCA5A5]/70 bg-[#DC2626]/8 px-3.5 py-1.5 text-xs font-semibold tracking-widest text-[#DC2626] uppercase">
        <span className="size-1.5 rounded-full bg-[#DC2626]" />
        {eyebrow}
      </span>
      <h2 className="mt-5 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[#0F172A]/65 sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
