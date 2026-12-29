import Image from "next/image";
import Link from "next/link";
import { Heart, Mail, MapPin, Phone } from "lucide-react";

import { CONTACT_INFO, FOOTER_LINKS } from "./data";
import { Reveal } from "./motion";
import logo from "@/assets/Blood Bond Donation App Logo.png";

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[#E2E8F0] bg-[#0F172A] text-[#F8FAFC]">
      <Reveal y={16} className="mx-auto max-w-6xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link
              href="/"
              aria-label="Blood Bond home"
              className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
            >
              <Image
                src={logo}
                alt="Blood Bond"
                width={76}
                height={76}
                className="size-16 rounded-xl object-contain"
              />
              <span className="font-heading text-xl font-bold tracking-tight">
                Blood<span className="text-[#DC2626]">Bond</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F8FAFC]/60">
              Bridging generous donors with people in need, one life-saving drop
              at a time.
            </p>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow BloodBridge on X"
              className="mt-5 inline-flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F8FAFC]/80 transition-colors hover:border-[#DC2626] hover:bg-[#DC2626] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
            >
              <XIcon className="size-4" />
            </a>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest text-[#F8FAFC]/50 uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.explore.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#F8FAFC]/75 transition-colors hover:text-[#FCA5A5]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest text-[#F8FAFC]/50 uppercase">
              Resources
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#F8FAFC]/75 transition-colors hover:text-[#FCA5A5]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest text-[#F8FAFC]/50 uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F8FAFC]/75">
              {CONTACT_INFO.slice(0, 3).map((item) => {
                const Icon =
                  item.icon === "Mail"
                    ? Mail
                    : item.icon === "Phone"
                      ? Phone
                      : MapPin;
                return (
                  <li key={item.label} className="flex items-start gap-2.5">
                    <Icon className="mt-0.5 size-4 shrink-0 text-[#DC2626]" />
                    {item.href ? (
                      <a
                        href={item.href}
                        className="transition-colors hover:text-[#FCA5A5]"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span>{item.value}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-[#F8FAFC]/50 sm:flex-row">
          <p>© 2026 Blood Bond. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Built with <Heart className="size-3.5 fill-[#DC2626] text-[#DC2626]" />{" "}
            for a healthier tomorrow.
          </p>
        </div>
      </Reveal>
    </footer>
  );
}
