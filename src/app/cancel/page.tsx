
import Link from "next/link";
import { PaymentToast } from "@/components/payment-toast";
import {
  XCircle,
  Heart,
  ArrowLeft,
  RefreshCw,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";

export default function CancelPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <PaymentToast
        type="info"
        message="Payment cancelled. You can try again anytime."
      />
      <div className="w-full max-w-xl">

        <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl">

          {/* Header */}
          <div className="bg-rose-50 px-6 py-10 text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-rose-100">
              <XCircle
                size={46}
                className="text-rose-600"
              />
            </div>

            <h1 className="text-3xl font-bold text-slate-900">
              Payment Cancelled
            </h1>

            <p className="mt-3 text-slate-600">
              Your donation process was cancelled.
              No worries, you can try again whenever you&apos;re ready.
            </p>
          </div>

          {/* Content */}
          <div className="p-6">

            {/* Message */}
            <div className="rounded-2xl bg-slate-50 p-6 text-center">
              <div className="mb-3 flex justify-center">
                <Heart
                  size={30}
                  className="text-rose-500"
                />
              </div>

              <h2 className="text-xl font-semibold text-slate-900">
                Your Support Matters!
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Every contribution helps us make a positive
                difference in our community. We appreciate
                your willingness to support our cause.
              </p>
            </div>

            {/* Information */}
            <div className="mt-6 space-y-4">

              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={21}
                  className="mt-0.5 shrink-0 text-emerald-600"
                />

                <div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    Payment Security
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Cancelling Checkout does not necessarily
                    mean a payment was made. Check your
                    payment status if you are unsure.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle
                  size={21}
                  className="mt-0.5 shrink-0 text-blue-600"
                />

                <div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    Need Assistance?
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    If you experienced any issues during
                    checkout, please contact our support team.
                  </p>
                </div>
              </div>

            </div>

            {/* Action Buttons */}
            <div className="mt-8 space-y-3">

              <Link
                href="/"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-6 py-4 font-semibold text-white transition hover:bg-rose-700"
              >
                <RefreshCw size={18} />
                Try Donating Again
              </Link>

              <Link
                href="/"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-4 font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <ArrowLeft size={18} />
                Back to Home
              </Link>

            </div>

            <p className="mt-6 text-center text-xs text-slate-400">
              Thank you for considering supporting our community ❤️
            </p>

          </div>
        </div>

      </div>
    </main>
  );
}
