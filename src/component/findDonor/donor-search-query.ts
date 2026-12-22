import type { BloodGroup } from "@/type/donationRequest";
import type { DonorSearchQuery } from "@/type/donor";

export const BLOOD_GROUPS: BloodGroup[] = [
    "A+",
    "A-",
    "B+",
    "B-",
    "AB+",
    "AB-",
    "O+",
    "O-",
];

export type DonorSearchParams = Record<
    string,
    string | string[] | undefined
>;

const firstValue = (value: string | string[] | undefined) =>
    Array.isArray(value) ? value[0] : value;

export const parseDonorSearchQuery = (
    params: DonorSearchParams,
): DonorSearchQuery => {
    const bloodGroup = firstValue(params.bloodGroup)?.trim() ?? "";
    const district = firstValue(params.district)?.trim() ?? "";
    const upazila = firstValue(params.upazila)?.trim() ?? "";

    return {
        bloodGroup: BLOOD_GROUPS.includes(bloodGroup as BloodGroup)
            ? (bloodGroup as BloodGroup)
            : undefined,
        district: district || undefined,
        upazila: upazila || undefined,
    };
};

export const donorSearchQueryKey = (query: DonorSearchQuery) =>
    [query.bloodGroup ?? "", query.district ?? "", query.upazila ?? ""].join("|");
