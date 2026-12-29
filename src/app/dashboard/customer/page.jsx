"use client";
import Link from "next/link";
import { CalendarCheck, CheckCircle2, Clock, PartyPopper, Wallet } from "lucide-react";
import { useApi } from "@/lib/useApi";
import PageHeader from "@/components/common/PageHeader";
import StatCard from "@/components/common/StatCard";
import StatusBadge, { PaymentBadge } from "@/components/common/StatusBadge";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import { TableSkeleton } from "@/components/common/Skeleton";
import { ChartCard, StatusPie } from "@/components/charts/Charts";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function CustomerOverview() {
  const { data, loading, error, reload } = useApi("/stats/customer");

  if (loading) return <TableSkeleton rows={6} />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  return (
    <>
      <PageHeader title="Overview" subtitle="A quick look at your catering bookings." action={<Link href="/packages" className="btn-primary">Book a package</Link>} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total bookings" value={data.totalBookings} icon={CalendarCheck} />
        <StatCard label="Pending requests" value={data.pendingRequests} icon={Clock} tone="gold" />
        <StatCard label="Confirmed bookings" value={data.confirmedBookings} icon={CheckCircle2} tone="sky" />
        <StatCard label="Completed events" value={data.completedEvents} icon={PartyPopper} />
        <StatCard label="Total amount paid" value={formatCurrency(data.totalPaid)} icon={Wallet} tone="gold" />
      </div>

      {data.awaitingPayment > 0 && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-turmeric-200 bg-turmeric-50 p-4 text-sm">
          <p><strong>{data.awaitingPayment}</strong> completed event{data.awaitingPayment > 1 ? "s are" : " is"} waiting for your payment.</p>
          <Link href="/dashboard/customer/bookings?status=Completed" className="btn-accent btn-sm">Pay now</Link>
        </div>
      )}

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <section>
          <h2 className="mb-3 text-lg font-bold">Recent bookings</h2>
          {data.recentBookings.length === 0 ? (
            <EmptyState title="No bookings yet" text="Explore packages and send your first booking request." action={<Link href="/packages" className="btn-primary">Explore packages</Link>} />
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>Package</th><th>Event date</th><th>Status</th><th>Payment</th><th /></tr></thead>
                <tbody>
                  {data.recentBookings.map((b) => (
                    <tr key={b._id}>
                      <td className="font-semibold">{b.snapshot.packageName}</td>
                      <td>{formatDate(b.eventDate)}</td>
                      <td><StatusBadge status={b.status} /></td>
                      <td><PaymentBadge booking={b} /></td>
                      <td><Link className="btn-outline btn-sm" href={`/dashboard/customer/bookings/${b._id}`}>View</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <ChartCard title="Booking status"><StatusPie data={data.statusDistribution} /></ChartCard>
      </div>
    </>
  );
}
