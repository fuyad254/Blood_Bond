"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Droplet, Search } from "lucide-react";

import { BLOOD_GROUPS } from "./data";
import { SectionHeading } from "./section-heading";
import { Stagger, fadeUpItem } from "./motion";

export function BloodGroupChips() {
  return (
    <section
      id="blood-groups"
      aria-labelledby="blood-groups-heading"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="blood-groups-heading">
          <SectionHeading
            eyebrow="Quick Search"
            title="Select a blood group to find donors"
            description="Jump straight to verified donors near you who match the blood type you need."
          />
        </div>

        <Stagger className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {BLOOD_GROUPS.map((group) => (
            <motion.div key={group} variants={fadeUpItem}>
              <Link
                href={`/find-donor?bloodGroup=${encodeURIComponent(group)}`}
                aria-label={`Search donors with blood group ${group}`}
                className="group relative flex flex-col items-center justify-center gap-1 rounded-2xl border border-[#E2E8F0] bg-white px-3 py-5 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#DC2626] hover:bg-[#DC2626] hover:shadow-[0_14px_28px_-14px_rgba(220,38,38,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] focus-visible:ring-offset-2"
              >
                <Droplet className="size-4 text-[#DC2626] transition-colors group-hover:text-white" />
                <span className="font-heading text-2xl font-bold tracking-tight text-[#0F172A] transition-colors group-hover:text-white">
                  {group}
                </span>
                <span className="text-[11px] font-medium text-[#0F172A]/55 transition-colors group-hover:text-white/80">
                  Find donors
                </span>
                <ArrowUpRight className="absolute top-2.5 right-2.5 size-3.5 text-[#0F172A]/25 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </Link>
            </motion.div>
          ))}
        </Stagger>

        <div className="mt-8 flex justify-center">
          <Link
            href="/search"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#DC2626] transition-colors hover:text-[#B91C1C]"
          >
            <Search className="size-4" />
            Browse all donors by location
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
