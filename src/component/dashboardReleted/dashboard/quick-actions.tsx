import Link from "next/link";
import { ArrowRight, Droplets, Heart, UserRound } from "lucide-react";

type QuickActionsProps = {
  browseHref: string;
  profileHref: string;
};

export default function QuickActions({
  browseHref,
  profileHref,
}: QuickActionsProps) {
  const actions = [
    {
      title: "Browse requests",
      description: "Find someone who needs you",
      href: browseHref,
      icon: Heart,
    },
    {
      title: "Update profile",
      description: "Keep your details up to date",
      href: profileHref,
      icon: UserRound,
    },
  ];

  return (
    <aside className="space-y-4" aria-label="Quick actions">
      <section className="rounded-2xl border border-[#eeeeeb] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
        <p className="text-xs font-bold uppercase tracking-[2px] text-gray-400">
          Quick actions
        </p>
        <h2 className="mt-2 text-lg font-semibold text-gray-900">
          Make a difference
        </h2>

        <div className="mt-5 space-y-2">
          {actions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                href={action.href}
                className="group flex items-center gap-3 rounded-xl border border-transparent px-2 py-3 transition hover:border-[#f1e6e6] hover:bg-[#fffafa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c83f3f]/30"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#fff0f0] text-[#c83f3f]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-gray-900">
                    {action.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-gray-500">
                    {action.description}
                  </span>
                </span>

                <ArrowRight
                  className="size-4 shrink-0 text-gray-300 transition group-hover:translate-x-0.5 group-hover:text-[#c83f3f]"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden rounded-2xl border border-[#f7e4e4] bg-[#fff5f5] p-6">
        <div className="flex size-9 items-center justify-center rounded-xl bg-white text-[#c83f3f] shadow-sm">
          <Droplets className="size-5" aria-hidden="true" />
        </div>
        <p className="mt-4 text-sm leading-6 text-[#7f3f3f]">
          One donation can help save up to three lives.
        </p>
      </section>
    </aside>
  );
}
