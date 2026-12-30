"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_INFO } from "./data";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./motion";

const contactIcons = { Mail, Phone, MapPin, Clock };

export function ContactUs() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    toast.success("Thanks for reaching out! We'll be in touch soon.");
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="contact-heading">
          <SectionHeading
            eyebrow="Contact Us"
            title="We're here whenever you need us"
            description="Questions about donating, requesting blood, or partnering with BloodBridge? Send us a note."
          />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <Card className="h-full rounded-3xl border-0 bg-[#0F172A] py-0 text-[#F8FAFC]">
              <CardContent className="flex h-full flex-col justify-between p-6 sm:p-8">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#FCA5A5] uppercase">
                    Get in touch
                  </span>
                  <h3 className="mt-5 font-heading text-2xl font-semibold">
                    Let&apos;s make saving lives easier, together.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F8FAFC]/65">
                    Our support team usually replies within one business day. For
                    urgent blood needs, contact your local hospital or blood bank
                    directly.
                  </p>
                </div>

                <div className="mt-8 space-y-4">
                  {CONTACT_INFO.map((item) => {
                    const Icon = contactIcons[item.icon];
                    const content = (
                      <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 transition-colors hover:border-[#DC2626]/50 hover:bg-white/8">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#DC2626]/20 text-[#FCA5A5]">
                          <Icon className="size-4.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[#F8FAFC]/55">
                            {item.label}
                          </p>
                          <p className="mt-0.5 text-sm font-semibold break-words text-[#F8FAFC]">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    );

                    return item.href ? (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
                      >
                        {content}
                      </a>
                    ) : (
                      <div key={item.label}>{content}</div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.12}>
            <Card className="rounded-3xl border-0 bg-[#F8FAFC] py-0 ring-1 ring-[#E2E8F0]">
              <CardContent className="p-6 sm:p-8">
                <h3 className="font-heading text-xl font-semibold text-[#0F172A]">
                  Send us a message
                </h3>
                <p className="mt-1.5 text-sm text-[#0F172A]/60">
                  Fill in the details below and we&apos;ll get back to you soon.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="contact-name" className="text-[#0F172A]">
                        Full name
                      </Label>
                      <Input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Alex Morgan"
                        className="h-11 rounded-xl border-[#E2E8F0] bg-white px-3.5"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-email" className="text-[#0F172A]">
                        Email address
                      </Label>
                      <Input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="alex@example.com"
                        className="h-11 rounded-xl border-[#E2E8F0] bg-white px-3.5"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-subject" className="text-[#0F172A]">
                      Subject
                    </Label>
                    <Input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      placeholder="How can we help?"
                      className="h-11 rounded-xl border-[#E2E8F0] bg-white px-3.5"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-message" className="text-[#0F172A]">
                      Message
                    </Label>
                    <Textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us a little about your question or request..."
                      className="min-h-32 rounded-xl border-[#E2E8F0] bg-white px-3.5 py-3"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="h-11 w-full rounded-xl bg-[#DC2626] px-6 font-semibold text-white hover:bg-[#B91C1C] sm:w-auto"
                  >
                    <Send className="size-4" />
                    Send message
                  </Button>

                  <AnimatePresence>
                    {submitted && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        role="status"
                        className="flex items-center gap-2.5 rounded-xl border border-[#DC2626]/30 bg-[#DC2626]/8 px-4 py-3 text-sm font-medium text-[#0F172A]"
                      >
                        <CheckCircle2 className="size-5 shrink-0 text-[#DC2626]" />
                        Thanks for reaching out! This is a demo form, so no
                        message was sent.
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
