"use client";
import Link from "next/link";
import { CalendarCheck, CheckCircle2, ClipboardList, Hourglass, Package, Wallet } from "lucide-react";
import { useApi } from "@/lib/useApi";
import PageHeader from "@/components/common/PageHeader";
import StatCard from "@/components/common/StatCard";
import ErrorState from "@/components/common/ErrorState";
import { TableSkeleton } from "@/components/common/Skeleton";
import { ChartCard, HorizontalBars, RevenueChart, StatusPie } from "@/components/charts/Charts";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function ManagerOverview() {
  const { data, loading, error, reload } = useApi("/stats/manager");
  if (loading) return <TableSkeleton rows={6} />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  return (
    <>
      <PageHeader title="Overview" subtitle="How your catering business is doing." action={<Link href="/dashboard/manager/packages/new" className="btn-primary">New package</Link>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total catering packages" value={data.totalPackages} icon={Package} />
        <StatCard label="Total booking requests" value={data.totalBookingRequests} icon={ClipboardList} tone="sky" />
        <StatCard label="Confirmed bookings" value={data.confirmedBookings} icon={CalendarCheck} />
        <StatCard label="Completed events" value={data.completedEvents} icon={CheckCircle2} />
        <StatCard label="Total revenue" value={formatCurrency(data.totalRevenue)} icon={Wallet} tone="gold" />
        <StatCard label="Completed, awaiting payment" value={data.awaitingPaymentCount} hint={formatCurrency(data.awaitingPaymentAmount)} icon={Hourglass} tone="red" />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <StatCard label="Total revenue received" value={formatCurrency(data.revenueReceived)} icon={Wallet} tone="gold" />
        <StatCard label="Successful transactions" value={data.successfulTransactions} icon={CheckCircle2} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <ChartCard title="Monthly revenue (last 6 months)"><RevenueChart data={data.monthlyRevenue} /></ChartCard>
        <ChartCard title="Booking status"><StatusPie data={data.statusDistribution} /></ChartCard>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <ChartCard title="Most popular packages"><HorizontalBars data={data.popularPackages} /></ChartCard>
        <section className="card p-5">
          <h2 className="mb-3 text-base font-bold">Completed events awaiting payment</h2>
          {data.awaitingPayment.length === 0 ? <p className="py-10 text-center text-sm text-ink-soft">Nothing is waiting for payment.</p> : (
            <ul className="divide-y divide-line">
              {data.awaitingPayment.map((b) => (
                <li key={b._id} className="flex items-center justify-between py-3 text-sm">
                  <div><p className="font-semibold">{b.customerName}</p><p className="text-xs text-ink-soft">{b.snapshot.packageName} &middot; {formatDate(b.completedAt)}</p></div>
                  <span className="font-semibold">{formatCurrency(b.totalAmount)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
