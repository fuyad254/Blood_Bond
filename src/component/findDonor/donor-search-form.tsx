"use client";

import { FormEvent, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { toast } from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { DISTRICTS, getUpazilas } from "@/lib/bd-locations";
import type { DonorSearchQuery } from "@/type/donor";
import { BLOOD_GROUPS, donorSearchQueryKey } from "./donor-search-query";

const selectClassName =
    "h-11 w-full cursor-pointer rounded-xl border border-input bg-background px-3.5 text-sm text-foreground shadow-xs outline-none transition-[border-color,box-shadow] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-muted/50 disabled:text-muted-foreground";

const labelClassName = "text-sm font-medium text-foreground";

type DonorFormState = {
    bloodGroup: string;
    district: string;
    upazila: string;
};

const SearchFormFields = ({
    initialState,
    hasActiveSearch,
}: {
    initialState: DonorFormState;
    hasActiveSearch: boolean;
}) => {
    const router = useRouter();
    const pathname = usePathname();
    const [form, setForm] = useState<DonorFormState>(initialState);
    const [error, setError] = useState("");

    const upazilaOptions = getUpazilas(form.district);
    const hasAnyFilter = Boolean(
        form.bloodGroup || form.district || form.upazila,
    );

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!hasAnyFilter) {
            const message = "Select at least one filter before searching.";
            setError(message);
            toast.error(message);
            return;
        }

        setError("");
        const params = new URLSearchParams();
        if (form.bloodGroup) params.set("bloodGroup", form.bloodGroup);
        if (form.district) params.set("district", form.district);
        if (form.upazila) params.set("upazila", form.upazila);

        const query = params.toString();
        toast.success("Searching for donors...");
        router.push(query ? `${pathname}?${query}` : pathname);
    };

    const handleReset = () => {
        setForm({ bloodGroup: "", district: "", upazila: "" });
        setError("");
        toast("Search filters cleared.", { icon: "🧹" });
        router.push(pathname);
    };

    return (
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="mb-6 flex items-start gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary ring-1 ring-border/60">
                    <Search className="size-5" />
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-foreground">
                        Search for donors
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Select a blood group and location to find matching
                        donors.
                    </p>
                </div>
            </div>

            <form
                onSubmit={handleSubmit}
                className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto] lg:items-end"
            >
                <div className="space-y-2">
                    <label htmlFor="donor-blood-group" className={labelClassName}>
                        Blood group
                    </label>
                    <select
                        id="donor-blood-group"
                        name="bloodGroup"
                        value={form.bloodGroup}
                        onChange={(event) =>
                            setForm((current) => ({
                                ...current,
                                bloodGroup: event.target.value,
                            }))
                        }
                        className={selectClassName}
                    >
                        <option value="">Select blood group</option>
                        {BLOOD_GROUPS.map((group) => (
                            <option key={group} value={group}>
                                {group}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="space-y-2">
                    <label htmlFor="donor-district" className={labelClassName}>
                        District
                    </label>
                    <select
                        id="donor-district"
                        name="district"
                        value={form.district}
                        onChange={(event) =>
                            setForm((current) => ({
                                ...current,
                                district: event.target.value,
                                upazila: "",
                            }))
                        }
                        className={selectClassName}
                    >
                        <option value="">Select district</option>
                        {DISTRICTS.map((district) => (
                            <option key={district} value={district}>
                                {district}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="space-y-2">
                    <label htmlFor="donor-upazila" className={labelClassName}>
                        Upazila
                    </label>
                    <select
                        id="donor-upazila"
                        name="upazila"
                        value={form.upazila}
                        disabled={!form.district}
                        onChange={(event) =>
                            setForm((current) => ({
                                ...current,
                                upazila: event.target.value,
                            }))
                        }
                        className={selectClassName}
                    >
                        <option value="">
                            {form.district
                                ? "Select upazila"
                                : "Select district first"}
                        </option>
                        {upazilaOptions.map((upazila) => (
                            <option key={upazila} value={upazila}>
                                {upazila}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex items-center gap-2">
                    <Button
                        type="submit"
                        size="lg"
                        className="h-11 w-full cursor-pointer rounded-xl px-6 sm:w-auto"
                    >
                        <Search className="mr-2 size-4" />
                        Search
                    </Button>

                    {hasActiveSearch && (
                        <Button
                            type="button"
                            variant="outline"
                            size="lg"
                            onClick={handleReset}
                            aria-label="Clear search"
                            className="h-11 cursor-pointer rounded-xl px-3"
                        >
                            <X className="size-4" />
                        </Button>
                    )}
                </div>
            </form>

            {error && (
                <p role="alert" className="mt-3 text-sm text-destructive">
                    {error}
                </p>
            )}
        </section>
    );
};

const DonorSearchForm = ({
    initialQuery,
}: {
    initialQuery: DonorSearchQuery;
}) => {
    const initialState: DonorFormState = {
        bloodGroup: initialQuery.bloodGroup ?? "",
        district: initialQuery.district ?? "",
        upazila: initialQuery.upazila ?? "",
    };

    // Remount the fields when the committed URL query changes (e.g. back/forward).
    return (
        <SearchFormFields
            key={donorSearchQueryKey(initialQuery)}
            initialState={initialState}
            hasActiveSearch={Boolean(
                initialQuery.bloodGroup ||
                    initialQuery.district ||
                    initialQuery.upazila,
            )}
        />
    );
};

export default DonorSearchForm;
