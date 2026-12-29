import type { Metadata } from "next";

import { BloodGroupChips } from "@/components/home/blood-group-chips";
import { CompatibilityChart } from "@/components/home/compatibility-chart";
import { ContactUs } from "@/components/home/contact-us";
import { EligibilityCheck } from "@/components/home/eligibility-check";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { MythsVsFacts } from "@/components/home/myths-vs-facts";
import { WhyDonate } from "@/components/home/why-donate";

export const metadata: Metadata = {
  title: "BloodBridge | Connect Donors, Save Lives",
  description:
    "Find matching blood donors near you, join as a donor, and learn everything about safe blood donation with BloodBridge.",
};

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <BloodGroupChips />
      <HowItWorks />
      <WhyDonate />
      <CompatibilityChart />
      <EligibilityCheck />
      <MythsVsFacts />
      <Faq />
      <ContactUs />
      
    </main>
  );
}
