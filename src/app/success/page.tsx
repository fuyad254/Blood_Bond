
import Link from "next/link";
import {
  CheckCircle2,
  Heart,
  ArrowRight,
  ShieldCheck,
  Receipt,
  CalendarDays,
  Mail,
} from "lucide-react";

import { stripe } from "@/lib/stripe";

interface SuccessPageProps {
  searchParams: Promise<{
    session_id?: string;
  }>;
}

export default async function SuccessPage({
  searchParams,
}: SuccessPageProps) {
  const { session_id } = await searchParams;

  // No session ID: payment cannot be verified.
  if (!session_id) {
    return <PaymentNotConfirmed />;
  }

  let session;

  try {
    // Verify the session directly with Stripe.
    session = await stripe.checkout.sessions.retrieve(session_id, {
      expand: ["payment_intent"],
    });
  } catch (error) {
    console.error("Stripe session retrieval failed:", error);
    return <PaymentNotConfirmed />;
  }

  // Only proceed if Stripe confirms payment.
  if (session.payment_status !== "paid") {
    return <PaymentNotConfirmed />;
  }

  // Extract payment intent ID safely.
  const paymentIntentId =
    typeof session.payment_intent === "string"
      ? session.payment_intent
      : session.payment_intent?.id ?? null;

  // ==========================================
  // PAYMENT DATA OBJECT
  // You can send this object to your backend API
  // ==========================================

  const paymentData = {
    // Stripe information
    stripeSessionId: session.id,
    paymentIntentId,
    customerId:
      typeof session.customer === "string"
        ? session.customer
        : session.customer?.id ?? null,

    // Payment information
    paymentStatus: session.payment_status,
    sessionStatus: session.status,
    paymentMode: session.mode,
    isLiveMode: session.livemode,

    // Amount information (Stripe amounts are in smallest currency units)
    amountTotal: session.amount_total,
    amountSubtotal: session.amount_subtotal,
    amountDiscount: session.total_details?.amount_discount ?? 0,
    amountTax: session.total_details?.amount_tax ?? 0,
    amountShipping: session.total_details?.amount_shipping ?? 0,
    currency: session.currency?.toUpperCase() ?? null,

    // Customer information
    customer: {
      name: session.customer_details?.name ?? null,
      email: session.customer_details?.email ?? null,
      phone: session.customer_details?.phone ?? null,
      address: session.customer_details?.address ?? null,
    },

    // Payment method information
    paymentMethodTypes: session.payment_method_types,

    // Additional information
    clientReferenceId: session.client_reference_id,
    metadata: session.metadata,

    // Timestamps
    createdAt: new Date(session.created * 1000).toISOString(),
    expiresAt: session.expires_at
      ? new Date(session.expires_at * 1000).toISOString()
      : null,

    // Record creation timestamp
    verifiedAt: new Date().toISOString(),
  };

  console.log(paymentData);

  // Later, you can send paymentData to your backend API here.
  // Example:
  //
  // await fetch("/api/payments", {
  //   method: "POST",
  //   headers: {
  //     "Content-Type": "application/json",
  //   },
  //   body: JSON.stringify(paymentData),
  // });

  // Format donation amount for display.
  const donationAmount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: session.currency?.toUpperCase() ?? "USD",
  }).format((session.amount_total ?? 0) / 100);

  const paymentDate = new Date(
    session.created * 1000
  ).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 flex items-center justify-center">
      <div className="w-full max-w-xl">

        {/* Success Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">

          {/* Header */}
          <div className="bg-emerald-50 px-6 py-10 text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
              <CheckCircle2
                size={46}
                className="text-emerald-600"
              />
            </div>

            <h1 className="text-3xl font-bold text-slate-900">
              Payment Successful!
            </h1>

            <p className="mt-3 text-slate-600">
              Thank you for your generous contribution.
              Your donation has been received successfully.
            </p>
          </div>

          {/* Donation Amount */}
          <div className="px-6 pt-8">
            <div className="rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 p-6 text-center text-white">
              <div className="mb-2 flex items-center justify-center gap-2">
                <Heart size={20} />
                <span className="text-sm font-medium">
                  Your Donation
                </span>
              </div>

              <h2 className="text-4xl font-bold">
                {donationAmount}
              </h2>

              <p className="mt-2 text-sm text-white/90">
                Your support makes a difference.
              </p>
            </div>
          </div>

          {/* Payment Details */}
          <div className="p-6">
            <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-slate-900">
              <Receipt size={20} />
              Payment Details
            </h3>

            <div className="space-y-4">

              <div className="flex justify-between gap-4">
                <span className="text-sm text-slate-500">
                  Payment status
                </span>
                <span className="text-sm font-semibold text-emerald-600">
                  Paid
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-sm text-slate-500">
                  Transaction ID
                </span>
                <span className="max-w-[60%] break-all text-right text-sm font-medium text-slate-700">
                  {session.id}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-sm text-slate-500">
                  Payment date
                </span>
                <span className="text-sm font-medium text-slate-700">
                  {paymentDate}
                </span>
              </div>

              {session.customer_details?.email && (
                <div className="flex justify-between gap-4">
                  <span className="flex items-center gap-2 text-sm text-slate-500">
                    <Mail size={15} />
                    Email
                  </span>
                  <span className="max-w-[60%] break-all text-right text-sm font-medium text-slate-700">
                    {session.customer_details.email}
                  </span>
                </div>
              )}

            </div>

            {/* Security Note */}
            <div className="mt-7 flex gap-3 rounded-xl bg-slate-50 p-4">
              <ShieldCheck
                size={22}
                className="shrink-0 text-emerald-600"
              />

              <p className="text-sm leading-6 text-slate-600">
                Your payment was securely processed through Stripe.
                Thank you for supporting our community.
              </p>
            </div>

            {/* Back Button */}
            <Link
              href="/"
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-6 py-4 font-semibold text-white transition hover:bg-rose-700"
            >
              Back to Community
              <ArrowRight size={19} />
            </Link>

            <p className="mt-5 text-center text-xs text-slate-400">
              Thank you for being part of our community ❤️
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-slate-400">
          Need help? Please contact our support team.
        </p>
      </div>
    </main>
  );
}

// Payment verification fallback component.
function PaymentNotConfirmed() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-lg">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
          <CalendarDays size={32} className="text-amber-600" />
        </div>

        <h1 className="text-2xl font-bold text-slate-900">
          Payment Not Confirmed
        </h1>

        <p className="mt-3 text-slate-600">
          We couldn&apos;t verify your payment. Please check your payment
          status or contact support if you believe you were charged.
        </p>

        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700"
        >
          Back to Home
          <ArrowRight size={18} />
        </Link>
      </div>
    </main>
  );
}
