"use client";

import {  useState } from "react";
import { toast } from "react-hot-toast";
import {
  Plus,
  Heart,
  Loader2,
  Wallet,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface IContribution {
  _id: string | undefined;
  userName: string;
  userEmail: string;
  amount: number;
  currency: "usd";
  paymentProvider: "stripe";
  paymentIntentId: string | null;
  checkoutSessionId?: string;
  paymentStatus: string;
  createdAt: string;
  updatedAt: Date | string;
}

interface CommunityFundingProps {
  fundingData: IContribution[];
  totalFund: number;
}



const CommunityFunding = ({
  fundingData,
  totalFund,
}: CommunityFundingProps) => {
  const totalContributions= totalFund
  const contributions= fundingData
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Calculate total contributions
  

  // Open donation modal
  const handleOpenDonation = () => {
    setAmount("");
    setIsDialogOpen(true);
  };

  // Close donation modal
  const handleCloseDonation = () => {
    if (isLoading) return;

    setIsDialogOpen(false);
    setAmount("");
  };

  // Handle amount input
  const handleAmountChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value;

    // Only allow positive numbers with up to 2 decimal places
    if (/^\d*\.?\d{0,2}$/.test(value)) {
      setAmount(value);
    }
  };

  // Handle donation
  
const handleDonate = async () => {
  const donationAmount = Number(amount);

  if (
    !Number.isFinite(donationAmount) ||
    donationAmount <= 0 ||
    donationAmount > 10000
  ) {
    toast.error("Please enter an amount between $1 and $10,000.");
    return;
  }

  const toastId = toast.loading("Starting secure checkout...");

  try {
    setIsLoading(true);

    const response = await fetch("/api/checkout_sessions", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        amount: amount,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Payment failed");
    }

    if (!data.url) {
      throw new Error("Stripe Checkout URL not found");
    }

    // Redirect customer to Stripe
    toast.success("Redirecting to secure checkout...", { id: toastId });
    window.location.href = data.url;

  } catch (error) {
    console.error("Donation error:", error);

    toast.error(
      error instanceof Error
        ? error.message
        : "Something went wrong!",
      { id: toastId }
    );

    setIsLoading(false);
  }
};

// Get contributor initials
const getInitials = (name: string) => {
  return name
  .split(" ")
  .map((word) => word.charAt(0))
  .slice(0, 2)
  .join("")
  .toUpperCase();
};

// Format currency
const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("en-BD", {
    maximumFractionDigits: 2,
  }).format(value);
};


function DateFormat({date}:{date: string;}) {
  const formattedDate = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(new Date(date));
  return <p>{formattedDate}</p>;
}


  return (
    <div className="min-h-screen bg-[#f8f8f6] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-gray-400">
              Small Gifts. Big Impact
            </p>

            <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
              Community funding
            </h1>

            <p className="mt-3 text-sm text-gray-500 sm:text-base">
              Every contribution helps keep lifesaving work moving.
            </p>
          </div>

          <Button
            onClick={handleOpenDonation}
            className="h-auto rounded-lg bg-[#c83f3f] px-6 cursor-pointer py-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#ad3030]"
          >
            <Plus className="mr-2 h-4 w-4" />
            Give a fund
          </Button>
        </div>

        {/* Total Contributions Card */}
        <div className="relative mb-8 overflow-hidden rounded-xl bg-[#bd3f3f] px-6 py-8 text-white shadow-sm sm:px-8">
          <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/5" />
          <div className="absolute -bottom-20 right-32 h-48 w-48 rounded-full bg-white/5" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/15">
                <Wallet className="h-7 w-7 text-white" />
              </div>

              <div>
                <p className="text-xs font-medium text-white/70">
                  Total community contributions
                </p>

                <h2 className="mt-2 text-3xl font-bold tracking-tight">
                  ${formatCurrency(totalContributions)}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-white/80">
              Raised by people like you
              <Heart className="h-4 w-4 fill-white" />
            </div>
          </div>
        </div>

        {/* Recent Contributions */}
        <div>
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-gray-400">
                Community Generosity
              </p>

              <h2 className="text-xl font-semibold text-gray-900">
                Recent contributions
              </h2>
            </div>

            <p className="text-xs text-gray-400">
              {contributions.length} contributions
            </p>
          </div>

          {/* Contributions Table */}
          <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#faf9f7] text-xs font-semibold text-gray-500">
                    <th className="px-6 py-5">Contributor</th>
                    <th className="px-6 py-5">Amount</th>
                    <th className="px-6 py-5">Date</th>
                  </tr>
                </thead>

                <tbody>
                  {contributions.map((contribution:IContribution) => (
                    <tr
                      key={contribution._id}
                      className="border-t border-gray-100 transition hover:bg-gray-50/60"
                    >
                      {/* Contributor */}
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f7eee8] text-xs font-bold text-[#987b6d]">
                            {getInitials(contribution.userName)}
                          </div>

                          <span className="text-sm font-semibold text-gray-800">
                            {contribution.userName}
                          </span>
                        </div>
                      </td>

                      {/* Amount */}
                      <td className="px-6 py-5">
                        <span className="text-sm font-semibold text-gray-900">
                          ${formatCurrency(contribution.amount)}
                        </span>
                      </td>

                      {/* Date */}
                      <td className="px-6 py-5">
                        <span className="text-sm text-gray-500">
                          <DateFormat date={contribution.createdAt} />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Empty State */}
            {contributions.length === 0 && (
              <div className="px-5 py-16 text-center">
                <Heart className="mx-auto mb-3 h-8 w-8 text-gray-300" />

                <h3 className="font-semibold text-gray-700">
                  No contributions yet
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  Be the first to support our community.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Donation Dialog */}
      <Dialog
        open={isDialogOpen}
        onOpenChange={(open) => {
          if (!open && isLoading) return;
          setIsDialogOpen(open);
        }}
      >
        <DialogContent className="max-w-[425px] rounded-2xl border border-gray-100 bg-white p-6">
          <DialogHeader>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fff0f0]">
              <Heart className="h-6 w-6 text-[#c83f3f]" />
            </div>

            <DialogTitle className="text-xl font-semibold text-gray-900">
              Give a fund
            </DialogTitle>

            <DialogDescription className="text-sm leading-6 text-gray-500">
              Your contribution can make a meaningful difference. Enter the
              amount you would like to donate.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-5 space-y-5">
            {/* Amount Input */}
            <div className="space-y-2">
              <Label
                htmlFor="donation-amount"
                className="text-sm font-semibold text-gray-700"
              >
                Donation amount
              </Label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-gray-500">
                  $
                </span>

                <Input
                  id="donation-amount"
                  type="text"
                  inputMode="decimal"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={handleAmountChange}
                  disabled={isLoading}
                  className="h-12 rounded-lg border-gray-200 pl-10 text-base focus-visible:ring-[#c83f3f]"
                />
              </div>

              <p className="text-xs text-gray-400">
                Enter the amount you want to contribute.
              </p>
            </div>

            {/* Donate Button */}
            
      
        <Button type="button" 
              onClick={handleDonate}
              disabled={
                isLoading ||
                !amount ||
                !Number.isFinite(Number(amount)) ||
                Number(amount) <= 0
              }
              className="h-12 w-full cursor-pointer rounded-lg bg-[#c83f3f] text-sm font-semibold text-white transition hover:bg-[#ad3030] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Donating...
                </>
              ) : (
                <>
                  <Heart className="mr-2 h-4 w-4" />
                  Donate now
                </>
              )}
            </Button>
      
            

            <button
              type="button"
              onClick={handleCloseDonation}
              disabled={isLoading}
              className="w-full text-center cursor-pointer text-sm font-medium text-gray-400 transition hover:text-gray-700 disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CommunityFunding;