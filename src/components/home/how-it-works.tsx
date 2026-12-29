"use client";

import { motion } from "framer-motion";
import { HeartHandshake, Search, UserPlus } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { HOW_IT_WORKS } from "./data";
import { SectionHeading } from "./section-heading";
import { Stagger, fadeUpItem } from "./motion";

const stepIcons = {
  UserPlus,
  Search,
  HeartHandshake,
};

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="how-it-works-heading">
          <SectionHeading
            eyebrow="How It Works"
            title="Three simple steps to make an impact"
            description="From signing up to showing up, BloodBridge makes giving blood effortless and transparent."
          />
        </div>

        <Stagger className="relative mt-14 grid gap-6 md:grid-cols-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-[16%] left-[16%] hidden h-px border-t border-dashed border-[#E2E8F0] md:block"
          />
          {HOW_IT_WORKS.map((item) => {
            const Icon = stepIcons[item.icon];
            return (
              <motion.div key={item.step} variants={fadeUpItem} className="relative">
                <Card className="h-full rounded-2xl border-0 bg-[#F8FAFC] py-0 ring-1 ring-[#E2E8F0] transition-colors hover:ring-[#DC2626]/40">
                  <CardContent className="flex h-full flex-col px-6 pt-7 pb-7 sm:px-8">
                    <div className="flex items-center justify-between">
                      <span className="flex size-14 items-center justify-center rounded-2xl bg-[#DC2626] text-white shadow-[0_12px_24px_-12px_rgba(220,38,38,0.8)]">
                        <Icon className="size-6" />
                      </span>
                      <span className="font-heading text-4xl font-bold text-[#E2E8F0]">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-6 font-heading text-xl font-semibold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#0F172A]/65 sm:text-base">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
