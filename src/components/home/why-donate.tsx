"use client";

import { motion } from "framer-motion";
import { HeartPulse, Siren, Sparkles, Users } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { WHY_DONATE } from "./data";
import { SectionHeading } from "./section-heading";
import { Stagger, fadeUpItem } from "./motion";

const benefitIcons = {
  HeartPulse,
  Siren,
  Users,
  Sparkles,
};

export function WhyDonate() {
  return (
    <section
      id="why-donate"
      aria-labelledby="why-donate-heading"
      className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="why-donate-heading">
          <SectionHeading
            eyebrow="Why Donate"
            title="Your generosity goes further than you think"
            description="A single visit can bring hope to patients, families, and entire communities."
          />
        </div>

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_DONATE.map((item) => {
            const Icon = benefitIcons[item.icon];
            return (
              <motion.div key={item.title} variants={fadeUpItem}>
                <Card className="group h-full rounded-2xl border-0 bg-white py-0 ring-1 ring-[#E2E8F0] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(15,23,42,0.25)] hover:ring-[#DC2626]/40">
                  <CardContent className="flex h-full flex-col px-6 pt-7 pb-7">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-[#DC2626]/10 text-[#DC2626] transition-colors group-hover:bg-[#DC2626] group-hover:text-white">
                      <Icon className="size-5.5" />
                    </span>
                    <h3 className="mt-5 font-heading text-lg font-semibold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#0F172A]/65">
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
