"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Droplets, Heart, ShieldCheck } from "lucide-react";

import heroVideo from "@/assets/vecteezy_blood-donor-at-blood-donation-camp-held-with-a-bouncy-ball_9387225.mp4";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const heroStats = [
  { value: "12,000+", label: "Registered donors" },
  { value: "3,400+", label: "Lives touched" },
  { value: "24 / 7", label: "Urgent requests" },
];

export function Hero() {
  return (
    <section
      id="hero"
      aria-label="BloodBridge introduction"
      className="relative isolate flex min-h-[calc(100svh-5rem)] w-full items-center overflow-hidden bg-[#0F172A]"
    >
      {/* Softly blurred background video */}
      <motion.video
        src={heroVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute inset-0 -z-20 h-full w-full object-cover blur-[3px] brightness-[0.6]"
      />

      {/* Dark cinematic overlay + Crimson Pulse glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0F172A]/85 via-[#0F172A]/75 to-[#0F172A]/95"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_35%,rgba(220,38,38,0.28),transparent_58%)]"
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-white/90 uppercase backdrop-blur-md"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#DC2626] opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[#DC2626]" />
            </span>
            BloodBridge · Donate with purpose
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="mt-7 font-heading text-4xl leading-[1.1] font-bold tracking-tight text-[#F8FAFC] sm:text-6xl lg:text-7xl"
          >
            One donation.{" "}
            <span className="text-[#DC2626]">A lifetime of difference.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#F8FAFC]/75 sm:text-lg"
          >
            BloodBridge connects generous donors with people who urgently need
            blood. Find a matching donor near you or sign up to become someone&apos;s
            lifeline today.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
            className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
          >
            <Button
              asChild
              size="lg"
              className={cn(
                "h-12 w-full rounded-full bg-[#DC2626] px-7 text-base font-semibold text-white shadow-[0_14px_34px_-12px_rgba(220,38,38,0.9)] transition-colors hover:bg-[#B91C1C] sm:w-auto"
              )}
            >
              <Link href="/find-donor">
                <Droplets className="size-5" />
                Search Donor
                <ArrowRight className="size-4" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className={cn(
                "h-12 w-full rounded-full border-white/30 bg-white/10 px-7 text-base font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20 hover:text-white sm:w-auto"
              )}
            >
              <Link href="/sign-up">
                <Heart className="size-5" />
                Join as Donor
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-white/15 pt-8"
          >
            {heroStats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="font-heading text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                  {stat.value}
                </span>
                <span className="text-xs tracking-wide text-[#F8FAFC]/60">
                  {stat.label}
                </span>
              </div>
            ))}
            <div className="flex items-center gap-1.5 text-xs text-[#F8FAFC]/60">
              <ShieldCheck className="size-4 text-[#DC2626]" />
              Verified &amp; secure
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
