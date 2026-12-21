
import { ArrowUpRight, Heart, Users, Wallet, type LucideIcon } from "lucide-react";
import Link from "next/link";

type StatisticsCardsProps = {
  donors: string;
  funding: string;
  requests: string;
};

type Statistic = {
  title: string;
  value: string;
  icon: LucideIcon;
  iconClassName: string;
  link: string;
};

export default function StatisticsCards({
  donors,
  funding,
  requests,
}: StatisticsCardsProps) {
  const statistics: Statistic[] = [
    {
      title: "Community donors",
      value: donors,
      icon: Users,
      iconClassName: "bg-[#fff0f0] text-[#c83f3f]",
      link: "/dashboard/all-users",
    },
    {
      title: "Community funding",
      value: funding,
      icon: Wallet,
      iconClassName: "bg-[#eaf7ef] text-[#2f9e63]",
      link: "/dashboard/funding",
    },
    {
      title: "Donation requests",
      value: requests,
      icon: Heart,
      iconClassName: "bg-[#f0edff] text-[#7b61c9]",
      link: "/dashboard/all-request",
    },
  ];

  return (
    <section
      aria-label="Community statistics"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {statistics.map((statistic) => {
        const Icon = statistic.icon;

        return (
          <Link
            key={statistic.title}
            href={statistic.link}
            className="group relative rounded-2xl border border-[#eeeeeb] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-18px_rgba(16,24,40,0.35)]"
          >
            <div
              className={`flex size-12 items-center justify-center rounded-xl ${statistic.iconClassName}`}
            >
              <Icon className="size-6" aria-hidden="true" />
            </div>

            <ArrowUpRight
              className="absolute top-5 right-5 size-4 text-gray-300 transition group-hover:text-[#c83f3f]"
              aria-hidden="true"
            />

            <p className="mt-5 text-3xl font-bold tracking-tight text-gray-900">
              {statistic.value}
            </p>

            <p className="mt-1 text-sm text-gray-500">
              {statistic.title}
            </p>
          </Link>
        );
      })}
    </section>
  );
}
