"use client";

import { useState, FormEvent } from "react";
import { toast } from "react-hot-toast";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

import {
  User,
  Droplet,
  CalendarDays,
  Hospital,
  MessageSquare,
  Save,
  Info,
  Loader2,
} from "lucide-react";
import { BloodGroup } from "@/type/donationRequest";
import { IDonation } from "@/type/createDonation";
import { createDonation } from "@/api/apiCallToBackend";
import { authClient } from "@/lib/auth-client";
import { DISTRICTS, getUpazilas } from "@/lib/bd-locations";
import { useRouter } from "next/navigation";

const bloodGroups: BloodGroup[] = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
];

interface DonationRequestFormProps {
  initialData?: Partial<IDonation>;
}

export default function DonationRequestForm({
  initialData,
}: DonationRequestFormProps) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const [submit, isSubmit] = useState(false);
  
  const [formData, setFormData] = useState<IDonation>({
    requesterName: user?.name ?? "",
    requesterEmail: user?.email ?? "",
    
    donorName: "",
    donorEmail: "",

    recipientName: initialData?.recipientName ?? "",
    recipientDistrict: initialData?.recipientDistrict ?? "",
    recipientUpazila: initialData?.recipientUpazila ?? "",

    hospitalName: initialData?.hospitalName ?? "",
    fullAddress: initialData?.fullAddress ?? "",

    bloodGroup: initialData?.bloodGroup ?? "A+",
    donationDate: initialData?.donationDate ?? "",
    donationTime: initialData?.donationTime ?? "",

    requestMessage: initialData?.requestMessage ?? "",

    status: initialData?.status ?? "pending",
    createdAt: initialData?.createdAt ?? new Date().toISOString(),
    updatedAt: initialData?.updatedAt ?? new Date().toISOString(),
  });
  
  if(session?.user.status==="blocked"){
    router.push('/block-user')
    return
  }
  // Upazila options depend on selected district.
  const upazilaOptions = getUpazilas(formData.recipientDistrict);

  const handleChange = (name: keyof IDonation, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      // Reset upazila when district changes to avoid mismatched selection.
      ...(name === "recipientDistrict" ? { recipientUpazila: "" } : {}),
    }));
  };

 
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    isSubmit(true);
    const toastId = toast.loading("Submitting donation request...");

    const submissionData: IDonation = {
      ...formData,
      status: "pending",
      updatedAt: new Date().toISOString(),
    };

    try {
      const result = await createDonation(submissionData);

      if (!result) throw new Error("Failed to create donation request");

      toast.success("Donation request submitted successfully.", { id: toastId });
      router.push("/dashboard");
    } catch {
      toast.error("Could not submit your request. Please try again.", {
        id: toastId,
      });
    } finally {
      isSubmit(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Page Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-red-600">
            <Droplet className="h-6 w-6 fill-red-600" />
            <span className="text-sm font-semibold uppercase tracking-wider">
              Blood Donation
            </span>
          </div>

          <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
            Donation Request
          </h1>

          <p className="text-sm text-slate-500">
            Provide the necessary information to create a blood donation
            request.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Requester Information */}
          <Card className="overflow-hidden border-slate-200 shadow-sm">
            <CardHeader className="border-b bg-white">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">
                    Requester Information
                  </CardTitle>
                  <CardDescription>
                    Personal information of the person making the request.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="grid gap-5 p-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Requester Name</Label>
                <Input value={user?.name} disabled />
              </div>

              <div className="space-y-2">
                <Label>Requester Email</Label>
                <Input type="email" value={user?.email} disabled />
              </div>
            </CardContent>
          </Card>

          {/* Recipient Information */}
          <Card className="overflow-hidden border-slate-200 shadow-sm">
            <CardHeader className="border-b bg-white">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-red-50 p-2 text-red-600">
                  <Droplet className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">
                    Recipient Information
                  </CardTitle>
                  <CardDescription>
                    Information about the person who needs blood.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-6 p-5">
              <div className="space-y-2">
                <Label>Recipient Name</Label>
                <Input
                  placeholder="Enter recipient name"
                  value={formData.recipientName}
                  onChange={(e) =>
                    handleChange("recipientName", e.target.value)
                  }
                  required
                />
              </div>

              {/* Blood Group */}
              <div className="space-y-3">
                <Label className="font-semibold">Blood Group</Label>

                <RadioGroup
                  value={formData.bloodGroup}
                  onValueChange={(value) => handleChange("bloodGroup", value)}
                  className="grid grid-cols-2 gap-3 sm:grid-cols-4"
                >
                  {bloodGroups.map((group) => (
                    <Label
                      key={group}
                      htmlFor={`blood-${group}`}
                      className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 transition-all ${
                        formData.bloodGroup === group
                          ? "border-red-500 bg-red-50 text-red-700"
                          : "border-slate-200 hover:border-red-300"
                      }`}
                    >
                      <RadioGroupItem id={`blood-${group}`} value={group} />
                      <span className="font-semibold">{group}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </div>

              {/* District Select */}
              <div className="space-y-2">
                <Label>Recipient District</Label>

                <Select
                  value={formData.recipientDistrict}
                  onValueChange={(value) =>
                    handleChange("recipientDistrict", value)
                  }
                >
                  <SelectTrigger className="w-full bg-white">
                    <SelectValue placeholder="Select recipient district" />
                  </SelectTrigger>

                  <SelectContent className="max-h-72">
                    {DISTRICTS.map((district) => (
                      <SelectItem key={district} value={district}>
                        {district}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Upazila (depends on district) */}
              <div className="space-y-2">
                <Label>Recipient Upazila</Label>
                <Select
                  value={formData.recipientUpazila}
                  onValueChange={(value) =>
                    handleChange("recipientUpazila", value)
                  }
                  disabled={!formData.recipientDistrict}
                >
                  <SelectTrigger className="w-full bg-white">
                    <SelectValue
                      placeholder={
                        formData.recipientDistrict
                          ? "Select recipient upazila"
                          : "Select district first"
                      }
                    />
                  </SelectTrigger>

                  <SelectContent className="max-h-72">
                    {upazilaOptions.map((upazila) => (
                      <SelectItem key={upazila} value={upazila}>
                        {upazila}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Hospital Information */}
          <Card className="overflow-hidden border-slate-200 shadow-sm">
            <CardHeader className="border-b bg-white">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-green-50 p-2 text-green-600">
                  <Hospital className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">
                    Hospital Information
                  </CardTitle>
                  <CardDescription>
                    Where the patient is receiving treatment.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="grid gap-5 p-5">
              <div className="space-y-2">
                <Label>Hospital Name</Label>
                <Input
                  placeholder="Enter hospital name"
                  value={formData.hospitalName}
                  onChange={(e) => handleChange("hospitalName", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Full Address</Label>
                <Textarea
                  placeholder="Enter complete hospital address"
                  rows={3}
                  value={formData.fullAddress}
                  onChange={(e) => handleChange("fullAddress", e.target.value)}
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Donation Schedule */}
          <Card className="overflow-hidden border-slate-200 shadow-sm">
            <CardHeader className="border-b bg-white">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-purple-50 p-2 text-purple-600">
                  <CalendarDays className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">Donation Schedule</CardTitle>
                  <CardDescription>
                    Select the required donation date and time.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="grid gap-5 p-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Donation Date</Label>
                <Input
                  type="date"
                  value={formData.donationDate}
                  onChange={(e) => handleChange("donationDate", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Donation Time</Label>
                <Input
                  type="time"
                  value={formData.donationTime}
                  onChange={(e) => handleChange("donationTime", e.target.value)}
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card className="overflow-hidden border-slate-200 shadow-sm">
            <CardHeader className="border-b bg-white">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-orange-50 p-2 text-orange-600">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">
                    Additional Information
                  </CardTitle>
                  <CardDescription>
                    Share any additional details about this request.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-5">
              <div className="space-y-2">
                <Label>Request Message</Label>
                <Textarea
                  placeholder="Write your message here..."
                  rows={5}
                  value={formData.requestMessage}
                  onChange={(e) =>
                    handleChange("requestMessage", e.target.value)
                  }
                />
              </div>
            </CardContent>
          </Card>

          {/* Pending Notice */}
          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />

            <div>
              <h4 className="font-semibold text-amber-900">
                Request Approval Notice
              </h4>

              <p className="mt-1 text-sm leading-relaxed text-amber-800">
                After submitting this request, your donation request will
                initially remain in pending status. It will be updated once the
                request has been reviewed.
              </p>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              className="cursor-pointer"
              onClick={() => window.history.back()}
            >
              Cancel
            </Button>
            <Button
                    type="submit"
                    disabled={submit}
                    className="bg-red-600 cursor-pointer text-white hover:bg-red-700"
                  >
              {submit ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                    <Save className="mr-2 h-4 w-4" />
                    Submit Request
                </>
              )}
              </Button>
            
          </div>
        </form>
      </div>
    </div>
  );
}
