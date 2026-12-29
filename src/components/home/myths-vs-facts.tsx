"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Eye, EyeOff, RotateCcw, XCircle } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { MYTHS_VS_FACTS } from "./data";
import { SectionHeading } from "./section-heading";
import { Reveal, Stagger, fadeUpItem } from "./motion";

export function MythsVsFacts() {
  const [revealed, setRevealed] = useState<boolean[]>(
    () => MYTHS_VS_FACTS.map(() => false)
  );

  const allRevealed = revealed.every(Boolean);
  const toggleAll = () => setRevealed(MYTHS_VS_FACTS.map(() => !allRevealed));
  const toggleOne = (index: number) =>
    setRevealed((prev) => prev.map((value, i) => (i === index ? !value : value)));

  return (
    <section
      id="myths"
      aria-labelledby="myths-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="myths-heading">
          <SectionHeading
            eyebrow="Myths vs Facts"
            title="Let's clear up the misconceptions"
            description="Tap a card to flip from myth to fact and see what really happens when you donate blood."
          />
        </div>

        <Reveal className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#DC2626] hover:text-[#DC2626] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
          >
            {allRevealed ? (
              <>
                <EyeOff className="size-4" />
                Hide all facts
              </>
            ) : (
              <>
                <Eye className="size-4" />
                Reveal all facts
              </>
            )}
          </button>
        </Reveal>

        <Stagger className="mt-9 grid gap-5 md:grid-cols-2">
          {MYTHS_VS_FACTS.map((item, index) => {
            const showFact = revealed[index];
            return (
              <motion.div key={item.myth} variants={fadeUpItem}>
                <Card
                  className={`h-full rounded-2xl border-0 py-0 ring-1 transition-colors duration-300 ${
                    showFact
                      ? "bg-[#0F172A] ring-[#0F172A]"
                      : "bg-[#F8FAFC] ring-[#E2E8F0]"
                  }`}
                >
                  <CardContent className="flex h-full flex-col justify-between p-6 sm:p-7">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={showFact ? "fact" : "myth"}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex size-9 items-center justify-center rounded-xl ${
                              showFact
                                ? "bg-[#DC2626] text-white"
                                : "bg-[#DC2626]/12 text-[#DC2626]"
                            }`}
                          >
                            {showFact ? (
                              <CheckCircle2 className="size-5" />
                            ) : (
                              <XCircle className="size-5" />
                            )}
                          </span>
                          <span
                            className={`text-xs font-bold tracking-widest uppercase ${
                              showFact ? "text-[#FCA5A5]" : "text-[#DC2626]"
                            }`}
                          >
                            {showFact ? "Fact" : "Myth"}
                          </span>
                        </div>
                        <p
                          className={`mt-4 text-base leading-relaxed font-medium sm:text-lg ${
                            showFact ? "text-[#F8FAFC]" : "text-[#0F172A]"
                          }`}
                        >
                          {showFact ? item.fact : item.myth}
                        </p>
                      </motion.div>
                    </AnimatePresence>

                    <button
                      type="button"
                      onClick={() => toggleOne(index)}
                      aria-label={
                        showFact ? "Show the myth again" : "Reveal the fact"
                      }
                      className={`mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:underline ${
                        showFact
                          ? "text-[#FCA5A5] hover:text-white"
                          : "text-[#DC2626] hover:text-[#B91C1C]"
                      }`}
                    >
                      <RotateCcw className="size-4" />
                      {showFact ? "Back to myth" : "See the fact"}
                    </button>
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
