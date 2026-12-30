// "use client";

// import { FormEvent, useState } from "react";
// import { HeartHandshake } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// interface DonateRequestButtonProps {
//   requestId: string;
//   donorName: string;
//   donorEmail: string;
// }

// export default function DonateRequestButton({
//   requestId,
//   donorName,
//   donorEmail,
// }: DonateRequestButtonProps) {
//   const [isOpen, setIsOpen] = useState(false);

//   // Ready for API integration.
//   const handleConfirmDonation = async (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     console.log("hello");

//     // TODO: call the donation API with:
//     // { requestId, donorName, donorEmail }
//     // On success: setIsOpen(false)
//   };

//   return (
//     <Dialog open={isOpen} onOpenChange={setIsOpen}>
//       <DialogTrigger asChild>
//         <Button
//           type="button"
//           className="w-full cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
//         >
//           <HeartHandshake className="size-4" />
//           Donate
//         </Button>
//       </DialogTrigger>

//       <DialogContent className="sm:max-w-md">
//         <DialogHeader>
//           <DialogTitle>Confirm your donation</DialogTitle>
//           <DialogDescription>
//             Your donor information is taken from your logged-in account.
//           </DialogDescription>
//         </DialogHeader>

//         <form
//           data-request-id={requestId}
//           onSubmit={handleConfirmDonation}
//           className="space-y-4"
//         >
//           <div className="space-y-2">
//             <Label htmlFor="donor-name">Donor name</Label>
//             <Input id="donor-name" value={donorName} readOnly />
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="donor-email">Donor email</Label>
//             <Input
//               id="donor-email"
//               type="email"
//               value={donorEmail}
//               readOnly
//             />
//           </div>

//           <DialogFooter>
//             <DialogClose asChild>
//               <Button type="button" variant="outline" className="cursor-pointer">
//                 Cancel
//               </Button>
//             </DialogClose>
//             <Button type="submit" className="cursor-pointer">
//               Confirm
//             </Button>
//           </DialogFooter>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// }



"use client";

import { FormEvent, useState } from "react";
import { HeartHandshake } from "lucide-react";
import { toast } from "react-hot-toast";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateDonationStatusToDonatRequest } from "@/api/apiCallToBackend";

interface DonateRequestButtonProps {
  requestId: string;
  donorName: string;
  donorEmail: string;
}

export default function DonateRequestButton({
  requestId,
  donorName,
  donorEmail,
}: DonateRequestButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleConfirmDonation = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    // Donor information object
    const submitData = {
      donorName: donorName,
      donorEmail: donorEmail,
      status: "inprogress"
    };

    
    

    const toastId = toast.loading("Confirming your donation...");

    try {
      setIsSaving(true);
      const result = await updateDonationStatusToDonatRequest(
        requestId,
        submitData
      );

      if (!result || result?.success === false) {
        throw new Error("Donation confirmation failed");
      }

      toast.success("Thank you! Your donation has been confirmed.", {
        id: toastId,
      });
      setIsOpen(false);
    } catch {
      toast.error("We couldn't confirm your donation. Please try again.", {
        id: toastId,
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          type="button"
          className="w-full cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
        >
          <HeartHandshake className="size-4" />
          Donate
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Confirm your donation</DialogTitle>
          <DialogDescription>
            Your donor information is taken from your logged-in account.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleConfirmDonation}
          className="space-y-4"
        >
          <div className="space-y-2">
            <Label htmlFor="donor-name">Donor name</Label>
            <Input
              id="donor-name"
              value={donorName}
              readOnly
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="donor-email">Donor email</Label>
            <Input
              id="donor-email"
              type="email"
              value={donorEmail}
              readOnly
            />
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                className="cursor-pointer"
                disabled={isSaving}
              >
                Cancel
              </Button>
            </DialogClose>

            <Button
              type="submit"
              className="cursor-pointer"
              disabled={isSaving}
            >
              {isSaving ? "Saving..." : "Confirm"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
