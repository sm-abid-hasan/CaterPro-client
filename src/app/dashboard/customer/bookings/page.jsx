"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { CalendarCheck } from "lucide-react";
import { api, toQuery } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { BOOKING_STATUSES } from "@/lib/constants";
import { formatCurrency, formatDate } from "@/lib/utils";
import PageHeader from "@/components/common/PageHeader";
import StatusBadge, { PaymentBadge } from "@/components/common/StatusBadge";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import Pagination from "@/components/common/Pagination";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { TableSkeleton } from "@/components/common/Skeleton";

function MyBookings() {
  const params = useSearchParams();
  const [status, setStatus] = useState(params.get("status") || "");
  const [page, setPage] = useState(1);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [busy, setBusy] = useState(false);
  const [payingId, setPayingId] = useState("");

  const { data, loading, error, reload } = useApi(`/bookings/my${toQuery({ status, page, limit: 10 })}`);

  async function cancelBooking() {
    setBusy(true);
    try {
      await api.patch(`/bookings/${cancelTarget._id}/cancel`);
      toast.success("Booking request cancelled.");
      setCancelTarget(null);
      reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function pay(booking) {
    setPayingId(booking._id);
    try {
      const res = await api.post("/payments/checkout", { bookingId: booking._id });
      window.location.href = res.url; // go to the secure payment page
    } catch (err) {
      toast.error(err.message);
      setPayingId("");
    }
  }

  return (
    <>
      <PageHeader title="My bookings" subtitle="Track requests, events and payments." />

      <div className="card mb-5 flex flex-wrap items-end gap-4 p-4">
        <div className="w-full sm:w-56">
          <label className="label" htmlFor="status">Filter by status</label>
          <select id="status" className="input" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            <option value="">All statuses</option>
            {BOOKING_STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        {status && <button className="btn-outline" onClick={() => setStatus("")}>Clear filter</button>}
      </div>

      {loading ? <TableSkeleton /> : error ? <ErrorState message={error} onRetry={reload} /> : data.data.length === 0 ? (
        <EmptyState icon={CalendarCheck} title="No bookings found" text="When you book a package it will appear here." action={<Link href="/packages" className="btn-primary">Explore packages</Link>} />
      ) : (
        <>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Package</th><th>Event date</th><th>Guests</th><th>Total</th><th>Booking</th><th>Payment</th><th>Actions</th></tr></thead>
              <tbody>
                {data.data.map((b) => (
                  <tr key={b._id}>
                    <td><p className="font-semibold">{b.snapshot.packageName}</p><p className="font-mono text-xs text-ink-faint">{b.bookingCode}</p></td>
                    <td className="whitespace-nowrap">{formatDate(b.eventDate)}</td>
                    <td>{b.guestCount}</td>
                    <td className="whitespace-nowrap font-semibold">{formatCurrency(b.totalAmount)}</td>
                    <td><StatusBadge status={b.status} /></td>
                    <td><PaymentBadge booking={b} /></td>
                    <td>
                      <div className="flex flex-wrap gap-2">
                        <Link href={`/dashboard/customer/bookings/${b._id}`} className="btn-outline btn-sm">View</Link>
                        {b.status === "Pending" && <button className="btn-danger btn-sm" onClick={() => setCancelTarget(b)}>Cancel</button>}
                        {b.status === "Completed" && b.paymentStatus !== "Paid" && (
                          <button className="btn-accent btn-sm" onClick={() => pay(b)} disabled={payingId === b._id}>{payingId === b._id ? "Redirecting..." : "Pay now"}</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={data.pagination.page} totalPages={data.pagination.totalPages} onChange={setPage} />
        </>
      )}

      <ConfirmDialog open={Boolean(cancelTarget)} danger loading={busy} title="Cancel this booking request?" message={`Your request for "${cancelTarget?.snapshot.packageName}" will be cancelled. This cannot be undone.`} confirmText="Yes, cancel request" onConfirm={cancelBooking} onCancel={() => setCancelTarget(null)} />
    </>
  );
}

export default function MyBookingsPage() {
  return <Suspense fallback={<TableSkeleton />}><MyBookings /></Suspense>;
}
