"use client";
import Link from "next/link";
import { CalendarCheck, CheckCircle2, Hourglass, Package, Store, Users, Wallet } from "lucide-react";
import { useApi } from "@/lib/useApi";
import PageHeader from "@/components/common/PageHeader";
import StatCard from "@/components/common/StatCard";
import ErrorState from "@/components/common/ErrorState";
import { TableSkeleton } from "@/components/common/Skeleton";
import { ChartCard, HorizontalBars, RevenueChart, StatusPie } from "@/components/charts/Charts";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function AdminOverview() {
  const { data, loading, error, reload } = useApi("/stats/admin");
  if (loading) return <TableSkeleton rows={6} />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  return (
    <>
      <PageHeader title="Platform overview" subtitle="Live statistics for the whole CaterPro platform." />
      {data.pendingApplications > 0 && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-turmeric-200 bg-turmeric-50 p-4 text-sm">
          <p><strong>{data.pendingApplications}</strong> catering partner application{data.pendingApplications > 1 ? "s are" : " is"} waiting for your approval.</p>
          <Link href="/dashboard/admin/applications" className="btn-accent btn-sm">Review applications</Link>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Registered customers" value={data.totalCustomers} icon={Users} tone="sky" />
        <StatCard label="Catering managers" value={data.totalManagers} icon={Store} />
        <StatCard label="Catering packages" value={data.totalPackages} icon={Package} />
        <StatCard label="Total bookings" value={data.totalBookings} icon={CalendarCheck} tone="sky" />
        <StatCard label="Completed events" value={data.completedEvents} icon={CheckCircle2} />
        <StatCard label="Total revenue received" value={formatCurrency(data.totalRevenue)} icon={Wallet} tone="gold" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <ChartCard title="Monthly revenue (last 6 months)"><RevenueChart data={data.monthlyRevenue} /></ChartCard>
        <ChartCard title="Booking status distribution"><StatusPie data={data.statusDistribution} /></ChartCard>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <ChartCard title="Total bookings per catering manager"><HorizontalBars data={data.bookingsPerManager} color="#2F7561" /></ChartCard>
        <ChartCard title="Most popular packages"><HorizontalBars data={data.popularPackages} /></ChartCard>
      </div>

      <section className="card mt-6 p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-base font-bold"><Hourglass className="h-5 w-5 text-turmeric-500" /> Completed bookings awaiting payment</h2>
          <span className="text-sm font-semibold">{data.awaitingPaymentCount} &middot; {formatCurrency(data.awaitingPaymentAmount)}</span>
        </div>
        {data.awaitingPayment.length === 0 ? <p className="py-8 text-center text-sm text-ink-soft">No pending payments.</p> : (
          <ul className="divide-y divide-line">
            {data.awaitingPayment.map((b) => (
              <li key={b._id} className="flex items-center justify-between py-3 text-sm">
                <div><p className="font-semibold">{b.customerName} <span className="font-mono text-xs text-ink-faint">{b.bookingCode}</span></p><p className="text-xs text-ink-soft">{b.snapshot.packageName} &middot; completed {formatDate(b.completedAt)}</p></div>
                <span className="font-semibold">{formatCurrency(b.totalAmount)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
