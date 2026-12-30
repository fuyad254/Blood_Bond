"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Droplets, ImagePlus, LoaderCircle } from "lucide-react";
import { toast } from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { DISTRICTS, getUpazilas } from "@/lib/bd-locations";
import { cn } from "@/lib/utils";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

type FormState = {
  name: string;
  email: string;
  avatar: string;
  bloodGroup: string;
  district: string;
  upazila: string;
  password: string;
  confirmPassword: string;
};

const initialForm: FormState = {
  name: "",
  email: "",
  avatar: "",
  bloodGroup: "",
  district: "",
  upazila: "",
  password: "",
  confirmPassword: "",
};

const inputClassName =
  "h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground shadow-xs outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground/80 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

const labelClassName = "text-sm font-medium text-foreground";

export default function SignUpPage() {
  const router = useRouter();
  const [form, setForm] = React.useState<FormState>(initialForm);
  const [avatarPreview, setAvatarPreview] = React.useState<string>("");
  const [avatarUploading, setAvatarUploading] = React.useState(false);
  const [avatarError, setAvatarError] = React.useState<string>("");
  const [error, setError] = React.useState<string>("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  // Upazila options depend on selected district.
  const upazilaOptions = getUpazilas(form.district);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    // Reset upazila when district changes to avoid mismatched selection.
    if (name === "district") {
      setForm((prev) => ({ ...prev, district: value, upazila: "" }));
      return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAvatarError("");
    const localPreview = URL.createObjectURL(file);
    setAvatarPreview(localPreview);

    const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
    if (!apiKey) {
      // Keep local preview when no ImageBB key is configured.
      setForm((prev) => ({ ...prev, avatar: "" }));
      return;
    }

    try {
      setAvatarUploading(true);
      const body = new FormData();
      body.append("image", file);

      const response = await fetch(
        `https://api.imgbb.com/1/upload?key=${apiKey}`,
        { method: "POST", body }
      );

      if (!response.ok) {
        throw new Error("Failed to upload image.");
      }

      const data = (await response.json()) as {
        data?: { display_url?: string };
      };
      const imageUrl = data.data?.display_url ?? "";
      setForm((prev) => ({ ...prev, avatar: imageUrl }));
      if (imageUrl) toast.success("Avatar uploaded successfully.");
    } catch {
      const message = "Avatar upload failed. You can try another image.";
      setAvatarError(message);
      toast.error(message);
      setForm((prev) => ({ ...prev, avatar: "" }));
    } finally {
      setAvatarUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      toast.error("Passwords do not match.");
      return;
    }

    if (!form.bloodGroup) {
      setError("Please select a blood group.");
      toast.error("Please select a blood group.");
      return;
    }

    try {
      setIsSubmitting(true);
      const { error: signUpError } = await authClient.signUp.email({
        name: form.name,
        email: form.email,
        password: form.password,
        avatar: form.avatar,
        bloodGroup: form.bloodGroup,
        district: form.district,
        upazila: form.upazila,
      });

      if (signUpError) {
        const message = signUpError.message || "Failed to create account.";
        setError(message);
        toast.error(message);
        return;
      }

      toast.success("Account created! Please sign in.");
      router.push("/sign-in");
      router.refresh()
    } catch {
      const message = "Something went wrong. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-background px-4 py-10 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,_color-mix(in_oklch,var(--primary)_18%,transparent),_transparent_70%)]"
      />

      <div className="relative w-full max-w-2xl">
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground ring-1 ring-border/70 transition-colors hover:bg-accent/80"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Droplets className="size-4" />
            </span>
            Blood Bond
          </Link>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Create your donor account
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
            Join Blood Bond to donate blood, respond to requests, and help save
            lives in your community.
          </p>
        </div>

        <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-[0_20px_60px_-20px_color-mix(in_oklch,var(--primary)_25%,transparent)] sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="name" className={labelClassName}>
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClassName}
                  autoComplete="name"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className={labelClassName}>
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={inputClassName}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="avatar" className={labelClassName}>
                Avatar
              </label>
              <div className="flex items-center gap-4 rounded-2xl border border-dashed border-border bg-muted/30 p-4">
                <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent ring-1 ring-border">
                  {avatarPreview ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={avatarPreview}
                      alt="Avatar preview"
                      className="size-full object-cover"
                    />
                  ) : (
                    <ImagePlus className="size-6 text-muted-foreground" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <input
                    id="avatar"
                    name="avatarFile"
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="block w-full text-sm text-muted-foreground file:mr-3 file:rounded-full file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary-foreground hover:file:bg-primary/90"
                  />
                  <p className="mt-2 text-xs text-muted-foreground">
                    {avatarUploading
                      ? "Uploading avatar to ImageBB..."
                      : "Upload a profile photo. The image will be hosted on ImageBB."}
                  </p>
                  {avatarError ? (
                    <p className="mt-1 text-xs text-destructive">{avatarError}</p>
                  ) : null}
                </div>
                {avatarUploading ? (
                  <LoaderCircle className="size-5 shrink-0 animate-spin text-primary" />
                ) : null}
              </div>
            </div>

            <fieldset className="space-y-3">
              <legend className={labelClassName}>Blood group</legend>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                {BLOOD_GROUPS.map((group) => {
                  const selected = form.bloodGroup === group;
                  return (
                    <label
                      key={group}
                      className={cn(
                        "flex cursor-pointer items-center justify-center rounded-xl border px-2 py-2.5 text-sm font-semibold transition-all",
                        "focus-within:ring-3 focus-within:ring-ring/50",
                        selected
                          ? "border-primary bg-primary text-primary-foreground shadow-[0_8px_20px_-10px_var(--primary)]"
                          : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-accent"
                      )}
                    >
                      <input
                        type="radio"
                        name="bloodGroup"
                        value={group}
                        checked={selected}
                        onChange={handleChange}
                        required
                        className="sr-only"
                      />
                      {group}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="district" className={labelClassName}>
                  District
                </label>
                <select
                  id="district"
                  name="district"
                  required
                  value={form.district}
                  onChange={handleChange}
                  className={cn(inputClassName, "pr-10")}
                >
                  <option value="" disabled>
                    Select your district
                  </option>
                  {DISTRICTS.map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="upazila" className={labelClassName}>
                  Upazila
                </label>
                <select
                  id="upazila"
                  name="upazila"
                  required
                  value={form.upazila}
                  onChange={handleChange}
                  disabled={!form.district}
                  className={cn(inputClassName, "pr-10")}
                >
                  <option value="" disabled>
                    {form.district ? "Select your upazila" : "Select district first"}
                  </option>
                  {upazilaOptions.map((upazila) => (
                    <option key={upazila} value={upazila}>
                      {upazila}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="password" className={labelClassName}>
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className={inputClassName}
                  autoComplete="new-password"
                  minLength={6}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="confirmPassword" className={labelClassName}>
                  Confirm password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  required
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  className={inputClassName}
                  autoComplete="new-password"
                  minLength={6}
                />
              </div>
            </div>

            {error ? (
              <p className="rounded-xl border border-destructive/20 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            ) : null}

            <p className="text-xs leading-5 text-muted-foreground">
              By creating an account, you agree to be contacted for blood
              donation requests in your area.
            </p>

            <Button
              type="submit"
              size="lg"
              className="h-11 w-full cursor-pointer rounded-full text-sm"
              disabled={avatarUploading || isSubmitting}
            >
              {isSubmitting
                ? "Creating account..."
                : avatarUploading
                  ? "Uploading avatar..."
                  : "Create account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
