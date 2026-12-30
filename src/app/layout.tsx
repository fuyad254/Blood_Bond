import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/component/global/navbar";
import { Suspense } from "react";
// Global chat widget (client component) shown on the full application.
import ChatWidget from "@/component/chat/chat-widget";
import { Footer } from "@/components/home/footer";
import { AppToaster } from "@/components/ui/app-toaster";
import logo from "@/assets/Blood Bond Donation App Logo.png";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.BETTER_AUTH_URL || "http://localhost:3000"),
  title: {
    default: "Blood Bond",
    template: "%s | Blood Bond",
  },
  description:
    "Connect blood donors with people in need, request donations, and support life-saving care.",
  icons: {
    icon: logo.src,
    shortcut: logo.src,
    apple: logo.src,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Suspense fallback={<div className="h-20 border-b border-border/50" />}>
          <Navbar/>
        </Suspense>
        {children}
        <Footer />
        {/* Floating AI chat assistant (bottom-right). Logged-out users can open/type but cannot submit. */}
        <ChatWidget />
        {/* Global toast notifications */}
        <AppToaster />
        </body>
    </html>
  );
}
