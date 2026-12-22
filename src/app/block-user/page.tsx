
import {
  ShieldAlert,
  LockKeyhole,
  HeartPulse,
  Mail,
  ArrowLeft,
  CircleAlert,
  Heart,
} from "lucide-react";

export default function BlockedPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 via-white to-rose-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">

        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="bg-red-600 p-2.5 rounded-xl shadow-lg shadow-red-200">
            <HeartPulse className="w-7 h-7 text-white" />
          </div>
          <span className="text-2xl font-extrabold text-gray-800">
            Blood<span className="text-red-600">Care</span>
          </span>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-red-100/50 border border-red-100 overflow-hidden">

          {/* Top Decoration */}
          <div className="h-2 bg-gradient-to-r from-red-400 via-red-600 to-rose-500" />

          <div className="px-6 sm:px-10 py-10 text-center">

            {/* Warning Icon */}
            <div className="relative w-24 h-24 mx-auto mb-7">
              <div className="absolute inset-0 bg-red-100 rounded-full animate-pulse" />
              <div className="absolute inset-2 bg-red-50 rounded-full flex items-center justify-center">
                <ShieldAlert className="w-12 h-12 text-red-600" strokeWidth={1.7} />
              </div>
            </div>

            {/* Status */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-100 mb-5">
              <span className="w-2 h-2 bg-red-500 rounded-full" />
              <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                Account Restricted
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Account <span className="text-red-600">Blocked!</span>
            </h1>

            <p className="text-gray-500 text-sm sm:text-base leading-7 max-w-sm mx-auto">
              We&apos;re sorry, but your account has been temporarily restricted
              by our administration team.
            </p>

            {/* Notice Box */}
            <div className="mt-8 bg-red-50 border border-red-100 rounded-2xl p-5 text-left">
              <div className="flex items-start gap-3">
                <div className="bg-red-100 rounded-lg p-2 shrink-0">
                  <LockKeyhole className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-sm mb-2">
                    What does this mean?
                  </h3>
                  <p className="text-gray-600 text-sm leading-6">
                    Your account access has been restricted by the
                    administrator. While your account is blocked, you
                    won&apos;t be able to create or submit any blood donation
                    requests.
                  </p>
                </div>
              </div>
            </div>

            {/* Information */}
            <div className="mt-6 text-left space-y-4">
              <div className="flex items-start gap-3">
                <CircleAlert className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-800 text-sm">
                    Why was my account blocked?
                  </h4>
                  <p className="text-gray-500 text-sm mt-1 leading-6">
                    Your account may have been restricted due to
                    administrative decisions or a violation of platform
                    guidelines.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-800 text-sm">
                    What should I do now?
                  </h4>
                  <p className="text-gray-500 text-sm mt-1 leading-6">
                    If you believe this is a mistake, please contact
                    our administration team to request a review.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Button */}
            <a
              href="mailto:admin@bloodcare.com"
              className="mt-8 w-full inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-3.5 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-red-200 hover:shadow-red-300 hover:-translate-y-0.5"
            >
              <Mail className="w-5 h-5" />
              Contact Administration
            </a>

            <p className="text-xs text-gray-400 mt-5 leading-5">
              Your account access will be restored once an administrator
              removes the restriction.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-7 text-center">
          <div className="flex items-center justify-center gap-2 text-red-600 mb-2">
            <Heart className="w-4 h-4 fill-red-600" />
            <span className="font-bold text-sm">BloodCare</span>
          </div>
          <p className="text-xs text-gray-400">
            Together, We Save Lives. Every Drop Counts.
          </p>
        </div>

      </div>
    </main>
  );
}
