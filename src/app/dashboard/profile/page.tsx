"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ImagePlus, LoaderCircle, UserRound } from "lucide-react";
import { toast } from "react-hot-toast";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { DISTRICTS, getUpazilas } from "@/lib/bd-locations";
import { cn } from "@/lib/utils";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

type ProfileForm = {
  name: string;
  avatar: string;
  bloodGroup: string;
  district: string;
  upazila: string;
};

const inputClassName =
  "h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground shadow-xs outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground/80 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

const labelClassName = "text-sm font-medium text-foreground";

function getInitials(name?: string | null, email?: string | null) {
  const source = name || email || "U";
  return source
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user as
    | {
        name?: string;
        email?: string;
        image?: string | null;
        avatar?: string | null;
        bloodGroup?: string;
        district?: string;
        upazila?: string;
        role?: string;
        status?: string;
      }
    | undefined;

  const [form, setForm] = React.useState<ProfileForm>({
    name: "",
    avatar: "",
    bloodGroup: "",
    district: "",
    upazila: "",
  });
  const [avatarPreview, setAvatarPreview] = React.useState("");
  const [avatarUploading, setAvatarUploading] = React.useState(false);
  const [avatarError, setAvatarError] = React.useState("");
  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState("");
  const [isSaving, setIsSaving] = React.useState(false);
  const [initialized, setInitialized] = React.useState(false);

  // The session comes from an external auth store, so this effect intentionally
  // hydrates the form once when that data becomes available.
  /* eslint-disable react-hooks/set-state-in-effect */
  React.useEffect(() => {
    if (!user || initialized) return;
    setForm({
      name: user.name || "",
      avatar: user.avatar || user.image || "",
      bloodGroup: user.bloodGroup || "",
      district: user.district || "",
      upazila: user.upazila || "",
    });
    setAvatarPreview(user.avatar || user.image || "");
    setInitialized(true);
  }, [user, initialized]);
  /* eslint-enable react-hooks/set-state-in-effect */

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
    setError("");
    setSuccess("");
    const localPreview = URL.createObjectURL(file);
    setAvatarPreview(localPreview);

    const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
    if (!apiKey) {
      const message =
        "ImageBB key is not configured. Add NEXT_PUBLIC_IMGBB_API_KEY to upload a new photo.";
      setAvatarError(message);
      toast.error(message);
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
      if (imageUrl) {
        setForm((prev) => ({ ...prev, avatar: imageUrl }));
        toast.success("Avatar uploaded successfully.");
      }
    } catch {
      const message = "Avatar upload failed. You can try another image.";
      setAvatarError(message);
      toast.error(message);
    } finally {
      setAvatarUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      setIsSaving(true);
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        const message = data.error || "Failed to update profile.";
        setError(message);
        toast.error(message);
        return;
      }

      setSuccess("Profile updated successfully.");
      toast.success("Profile updated successfully.");
      await authClient.getSession();
      router.refresh();
    } catch {
      const message = "Something went wrong. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setIsSaving(false);
    }
  };

  if (isPending) {
    return (
      <div className="rounded-3xl border border-border/80 bg-card p-6 text-sm text-muted-foreground shadow-sm">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-border/80 bg-card p-6 shadow-sm">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="size-16 ring-1 ring-border">
              <AvatarImage
                src={avatarPreview || user?.avatar || user?.image || ""}
                alt={form.name || user?.name || "User avatar"}
              />
              <AvatarFallback className="bg-accent text-base font-semibold text-accent-foreground">
                {getInitials(form.name || user?.name, user?.email)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium text-primary">My profile</p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                {form.name || user?.name || "User"}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {user?.email || "—"}
              </p>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full bg-accent px-3 py-2 text-sm font-medium text-accent-foreground ring-1 ring-border/70">
            <UserRound className="size-4 text-primary" />
            <span className="capitalize">{user?.role || "donor"}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="space-y-2">
            <label htmlFor="avatar" className={labelClassName}>
              Profile photo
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
                    ? "Uploading image to ImageBB..."
                    : "Upload a new photo to update your avatar."}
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
                value={user?.email || ""}
                disabled
                className={cn(inputClassName, "cursor-not-allowed bg-muted/50 text-muted-foreground")}
              />
              <p className="text-xs text-muted-foreground">
                Email cannot be changed.
              </p>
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
                {/* Keep existing saved value visible if it's outside the current list */}
                {form.district && !DISTRICTS.includes(form.district) && (
                  <option value={form.district}>{form.district}</option>
                )}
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
                {/* Keep existing saved value visible if it's outside the current list */}
                {form.upazila && !upazilaOptions.includes(form.upazila) && (
                  <option value={form.upazila}>{form.upazila}</option>
                )}
                {upazilaOptions.map((upazila) => (
                  <option key={upazila} value={upazila}>
                    {upazila}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-muted/20 p-4">
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Role
              </p>
              <p className="mt-2 text-sm font-medium text-foreground capitalize">
                {user?.role || "donor"}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-muted/20 p-4">
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Status
              </p>
              <p className="mt-2 text-sm font-medium text-foreground capitalize">
                {user?.status || "active"}
              </p>
            </div>
          </div>

          {error ? (
            <p className="rounded-xl border border-destructive/20 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          ) : null}

          {success ? (
            <p className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-700">
              {success}
            </p>
          ) : null}

          <div className="flex justify-end">
            <Button
              type="submit"
              size="lg"
              className="h-11 rounded-full px-6"
              disabled={isSaving || avatarUploading}
            >
              {isSaving
                ? "Saving changes..."
                : avatarUploading
                  ? "Uploading image..."
                  : "Save changes"}
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
