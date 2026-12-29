"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Info, XCircle } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { BLOOD_GROUPS, COMPATIBILITY, type BloodGroup } from "./data";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./motion";

export function CompatibilityChart() {
  const [donor, setDonor] = useState<BloodGroup>("O-");
  const [recipient, setRecipient] = useState<BloodGroup>("A+");

  const isCompatible = COMPATIBILITY[donor].donateTo.includes(recipient);

  return (
    <section
      id="compatibility"
      aria-labelledby="compatibility-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="compatibility-heading">
          <SectionHeading
            eyebrow="Compatibility Guide"
            title="Understand who can give and receive"
            description="Select a donor and recipient blood group below, or tap any cell in the chart to explore safe red-blood-cell matches."
          />
        </div>

        <Reveal delay={0.1} className="mt-12">
          <Card className="overflow-hidden rounded-3xl border-0 bg-[#F8FAFC] py-0 ring-1 ring-[#E2E8F0]">
            <CardContent className="px-4 pt-6 pb-6 sm:px-8 sm:pt-8 sm:pb-8">
              {/* Selectors */}
              <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-end">
                <div>
                  <p className="mb-2.5 text-xs font-semibold tracking-wider text-[#0F172A]/60 uppercase">
                    Donor blood group
                  </p>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Donor blood group">
                    {BLOOD_GROUPS.map((group) => (
                      <button
                        key={`donor-${group}`}
                        type="button"
                        onClick={() => setDonor(group)}
                        aria-pressed={donor === group}
                        className={`min-w-12 rounded-xl border px-3 py-2 text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] ${
                          donor === group
                            ? "border-[#DC2626] bg-[#DC2626] text-white shadow-[0_8px_18px_-10px_rgba(220,38,38,0.9)]"
                            : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#DC2626]/50"
                        }`}
                      >
                        {group}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="hidden items-center justify-center pb-2 text-[#DC2626] md:flex">
                  <span className="text-xl font-semibold">→</span>
                </div>

                <div>
                  <p className="mb-2.5 text-xs font-semibold tracking-wider text-[#0F172A]/60 uppercase">
                    Recipient blood group
                  </p>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Recipient blood group">
                    {BLOOD_GROUPS.map((group) => (
                      <button
                        key={`recipient-${group}`}
                        type="button"
                        onClick={() => setRecipient(group)}
                        aria-pressed={recipient === group}
                        className={`min-w-12 rounded-xl border px-3 py-2 text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] ${
                          recipient === group
                            ? "border-[#0F172A] bg-[#0F172A] text-white shadow-sm"
                            : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0F172A]/40"
                        }`}
                      >
                        {group}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live verdict */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${donor}-${recipient}-${isCompatible}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  role="status"
                  aria-live="polite"
                  className={`mt-6 flex items-start gap-3 rounded-2xl border p-4 sm:items-center ${
                    isCompatible
                      ? "border-[#DC2626]/25 bg-[#DC2626]/8 text-[#0F172A]"
                      : "border-[#E2E8F0] bg-white text-[#0F172A]/75"
                  }`}
                >
                  {isCompatible ? (
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#DC2626] sm:mt-0" />
                  ) : (
                    <XCircle className="mt-0.5 size-5 shrink-0 text-[#0F172A]/40 sm:mt-0" />
                  )}
                  <p className="text-sm leading-relaxed">
                    <span className="font-semibold text-[#0F172A]">
                      {donor} → {recipient}:{" "}
                      {isCompatible ? "Compatible match" : "Not a compatible match"}
                    </span>{" "}
                    {isCompatible
                      ? `A ${donor} donor can safely donate red blood cells to a ${recipient} recipient.`
                      : `A ${donor} donor cannot donate red blood cells to a ${recipient} recipient. Choose another pairing or explore the matrix below.`}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Full compatibility matrix */}
              <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
                <table className="w-full min-w-[540px] border-collapse text-center text-sm">
                  <caption className="sr-only">
                    Red blood cell donation compatibility chart; rows are donors and columns are recipients.
                  </caption>
                  <thead>
                    <tr className="bg-[#F8FAFC]">
                      <th
                        scope="col"
                        className="border-b border-r border-[#E2E8F0] px-4 py-3 text-left text-xs font-semibold tracking-wider text-[#0F172A]/60 uppercase"
                      >
                        Donor ↓ / Recipient →
                      </th>
                      {BLOOD_GROUPS.map((group) => (
                        <th
                          key={`col-${group}`}
                          scope="col"
                          className={`border-b border-[#E2E8F0] px-3 py-3 text-sm font-bold transition-colors ${
                            recipient === group
                              ? "bg-[#0F172A] text-white"
                              : "text-[#0F172A]"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setRecipient(group)}
                            className="cursor-pointer focus-visible:outline-none focus-visible:underline"
                          >
                            {group}
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {BLOOD_GROUPS.map((rowGroup) => (
                      <tr key={`row-${rowGroup}`}>
                        <th
                          scope="row"
                          className={`border-r border-[#E2E8F0] px-4 py-3 text-left text-sm font-bold transition-colors ${
                            donor === rowGroup
                              ? "bg-[#DC2626] text-white"
                              : "bg-[#F8FAFC] text-[#0F172A]"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setDonor(rowGroup)}
                            className="cursor-pointer focus-visible:outline-none focus-visible:underline"
                          >
                            {rowGroup}
                          </button>
                        </th>
                        {BLOOD_GROUPS.map((colGroup) => {
                          const match = COMPATIBILITY[rowGroup].donateTo.includes(colGroup);
                          const selected = donor === rowGroup && recipient === colGroup;
                          return (
                            <td
                              key={`${rowGroup}-${colGroup}`}
                              className="border-b border-r border-[#E2E8F0] p-1.5 last:border-r-0"
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  setDonor(rowGroup);
                                  setRecipient(colGroup);
                                }}
                                aria-label={`${rowGroup} donor to ${colGroup} recipient: ${match ? "compatible" : "not compatible"}`}
                                className={`flex size-9 w-full items-center justify-center rounded-lg text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] ${
                                  selected
                                    ? "bg-[#DC2626] text-white ring-2 ring-[#0F172A] ring-offset-1"
                                    : match
                                      ? "bg-[#DC2626]/12 text-[#DC2626] hover:bg-[#DC2626] hover:text-white"
                                      : "text-[#0F172A]/25 hover:bg-[#F8FAFC]"
                                }`}
                              >
                                {match ? "✓" : "–"}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-[#0F172A]/55">
                <Info className="mt-0.5 size-4 shrink-0 text-[#DC2626]" />
                This chart covers ABO and RhD red blood cell compatibility for
                guidance only. Hospitals perform crossmatching before every
                transfusion, so always follow medical staff advice.
              </p>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
