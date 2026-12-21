import { getDonationOnPublic } from '@/api/apiCallToBackend';
import { IDonation } from '@/type/donationRequest';
import { auth } from '@/lib/auth';
import {
    ArrowLeft,
    CalendarDays,
    Clock,
    Droplets,
    Hospital,
    Mail,
    MapPin,
    MessageSquareText,
    ShieldCheck,
    UserRound,
} from 'lucide-react';
import { headers } from 'next/headers';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Suspense } from 'react';
import DonateRequestButton from './donate-request-button';

const formatDate = (value: string | Date) => {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return 'Date not set';
    }

    return date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    });
};

const displayValue = (value?: string | null) =>
    value?.trim() ? value : 'Not provided';

const statusLabel = (status: IDonation['status']) => {
    if (status === 'inprogress') return 'In progress';

    return status.charAt(0).toUpperCase() + status.slice(1);
};

const DetailItem = ({
    icon: Icon,
    label,
    value,
}: {
    icon: React.ComponentType<{ className?: string }>;
    label: string;
    value: string;
}) => (
    <div className="flex items-start gap-3 rounded-xl border border-border bg-muted/20 p-4">
        <Icon className="mt-0.5 size-4.5 shrink-0 text-primary" />
        <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {label}
            </p>
            <p className="mt-1 break-words text-sm text-foreground">{value}</p>
        </div>
    </div>
);

const DetailsFallback = () => (
    <div
        aria-label="Loading donation request details"
        className="mt-6 animate-pulse space-y-4"
    >
        <div className="h-40 rounded-2xl border border-border bg-muted/40" />
        <div className="h-96 rounded-2xl border border-border bg-muted/40" />
        <div className="h-28 rounded-2xl border border-border bg-muted/40" />
    </div>
);

const DonationDetails = async ({
    params,
}: {
    params: Promise<{ id: string }>;
}) => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        redirect('/sign-in');
    }

    const { id } = await params;
    const donations = await getDonationOnPublic();
    const request = donations.find((item) => item._id === id);

    if (!request) {
        notFound();
    }

    return (
        <>
            <header className="mt-6 flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] text-primary">
                        <Droplets className="size-4" />
                        Donation request
                    </p>
                    <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
                        {request.recipientName}
                    </h1>
                    <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="size-4" />
                        {displayValue(request.recipientUpazila)},{' '}
                        {displayValue(request.recipientDistrict)}
                    </p>
                </div>

                <div className="flex flex-col items-start gap-2 sm:items-end">
                    <span className="inline-flex rounded-lg bg-primary/10 px-4 py-2 text-lg font-bold text-primary">
                        {request.bloodGroup}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground">
                        <ShieldCheck className="size-3.5" />
                        Signed-in donors only
                    </span>
                </div>
            </header>

            <section className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-foreground">
                    Request details
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                    Full information about this blood donation request.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <DetailItem
                        icon={UserRound}
                        label="Recipient name"
                        value={displayValue(request.recipientName)}
                    />
                    <DetailItem
                        icon={Droplets}
                        label="Blood group"
                        value={request.bloodGroup}
                    />
                    <DetailItem
                        icon={MapPin}
                        label="District"
                        value={displayValue(request.recipientDistrict)}
                    />
                    <DetailItem
                        icon={MapPin}
                        label="Upazila"
                        value={displayValue(request.recipientUpazila)}
                    />
                    <DetailItem
                        icon={Hospital}
                        label="Hospital"
                        value={displayValue(request.hospitalName)}
                    />
                    <DetailItem
                        icon={MapPin}
                        label="Full address"
                        value={displayValue(request.fullAddress)}
                    />
                    <DetailItem
                        icon={CalendarDays}
                        label="Donation date"
                        value={formatDate(request.donationDate)}
                    />
                    <DetailItem
                        icon={Clock}
                        label="Donation time"
                        value={displayValue(request.donationTime)}
                    />
                    <DetailItem
                        icon={UserRound}
                        label="Requested by"
                        value={displayValue(request.requesterName)}
                    />
                    <DetailItem
                        icon={Mail}
                        label="Requester email"
                        value={displayValue(request.requesterEmail)}
                    />
                    <DetailItem
                        icon={ShieldCheck}
                        label="Status"
                        value={statusLabel(request.status)}
                    />
                    <DetailItem
                        icon={UserRound}
                        label="Assigned donor"
                        value={displayValue(request.donorName)}
                    />
                    <DetailItem
                        icon={Mail}
                        label="Donor email"
                        value={displayValue(request.donorEmail)}
                    />
                </div>

                <div className="mt-6 rounded-xl border border-border bg-muted/20 p-4">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        <MessageSquareText className="size-4" />
                        Request message
                    </p>
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-foreground">
                        {displayValue(request.requestMessage)}
                    </p>
                </div>
            </section>

            <section className="mt-6 flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-foreground">
                        Ready to help?
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Confirm your donation for {displayValue(request.recipientName)}.
                    </p>
                </div>

                <DonateRequestButton
                    requestId={request._id ?? ''}
                    donorName={session.user.name ?? ''}
                    donorEmail={session.user.email ?? ''}
                />
            </section>
        </>
    );
};

const page = ({ params }: { params: Promise<{ id: string }> }) => {
    return (
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
            <Link
                href="/find-donor"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
                <ArrowLeft className="size-4" />
                Back to all requests
            </Link>

            <Suspense fallback={<DetailsFallback />}>
                <DonationDetails params={params} />
            </Suspense>
        </main>
    );
};

export default page;
