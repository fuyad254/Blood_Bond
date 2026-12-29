"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CircleHelp, ClipboardCheck } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { ELIGIBILITY_CHECKLIST } from "./data";
import { SectionHeading } from "./section-heading";
import { Reveal, Stagger, fadeUpItem } from "./motion";

export function EligibilityCheck() {
  const [checked, setChecked] = useState<boolean[]>(
    () => ELIGIBILITY_CHECKLIST.map(() => false)
  );

  const toggle = (index: number) =>
    setChecked((prev) => prev.map((value, i) => (i === index ? !value : value)));

  const completed = checked.filter(Boolean).length;
  const total = ELIGIBILITY_CHECKLIST.length;
  const allMet = completed === total;
  const percent = Math.round((completed / total) * 100);

  return (
    <section
      id="eligibility"
      aria-labelledby="eligibility-heading"
      className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="eligibility-heading">
          <SectionHeading
            eyebrow="Eligibility Check"
            title="Am I eligible to donate blood?"
            description="Tick off the statements that apply to you for a quick self-check before visiting a donation center."
          />
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <Reveal>
            <Card className="rounded-3xl border-0 bg-white py-0 ring-1 ring-[#E2E8F0]">
              <CardContent className="p-5 sm:p-7">
                <Stagger className="space-y-3">
                  {ELIGIBILITY_CHECKLIST.map((item, index) => (
                    <motion.div key={item.title} variants={fadeUpItem}>
                      <label
                        className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-all ${
                          checked[index]
                            ? "border-[#DC2626]/40 bg-[#DC2626]/6"
                            : "border-[#E2E8F0] bg-[#F8FAFC]/60 hover:border-[#DC2626]/30"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked[index]}
                          onChange={() => toggle(index)}
                          className="peer sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg border-2 transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-[#DC2626] peer-focus-visible:ring-offset-2 ${
                            checked[index]
                              ? "border-[#DC2626] bg-[#DC2626] text-white"
                              : "border-[#CBD5E1] bg-white"
                          }`}
                        >
                          {checked[index] && <Check className="size-4" />}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-[#0F172A] sm:text-base">
                            {item.title}
                          </span>
                          <span className="mt-1 block text-xs leading-relaxed text-[#0F172A]/60 sm:text-sm">
                            {item.description}
                          </span>
                        </span>
                      </label>
                    </motion.div>
                  ))}
                </Stagger>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.15}>
            <Card className="rounded-3xl border-0 bg-[#0F172A] py-0 text-[#F8FAFC] shadow-[0_24px_48px_-28px_rgba(15,23,42,0.7)]">
              <CardContent className="p-6 sm:p-7">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#DC2626] text-white">
                  <ClipboardCheck className="size-5" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold">
                  Your quick result
                </h3>
                <p className="mt-2 text-sm text-[#F8FAFC]/65">
                  {completed} of {total} criteria selected
                </p>

                <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                  <motion.div
                    className="h-full rounded-full bg-[#DC2626]"
                    initial={false}
                    animate={{ width: `${percent}%` }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-xs text-[#F8FAFC]/55">
                  <span>Self-check progress</span>
                  <span>{percent}%</span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={allMet ? "ready" : "pending"}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className={`mt-6 rounded-2xl border p-4 text-sm leading-relaxed ${
                      allMet
                        ? "border-[#DC2626]/50 bg-[#DC2626]/20 text-[#F8FAFC]"
                        : "border-white/15 bg-white/5 text-[#F8FAFC]/75"
                    }`}
                  >
                    {allMet
                      ? "You look like a great candidate to donate! A final screening and hemoglobin check at the center will confirm eligibility on the day."
                      : "Check each statement that applies to you. Final eligibility is always confirmed by a qualified blood center during screening."}
                  </motion.div>
                </AnimatePresence>

                <p className="mt-5 flex items-start gap-2 text-xs text-[#F8FAFC]/50">
                  <CircleHelp className="mt-0.5 size-4 shrink-0" />
                  This checklist is informational and not a medical evaluation.
                  If unsure, consult a healthcare professional.
                </p>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
