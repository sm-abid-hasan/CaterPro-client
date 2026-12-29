"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { ClipboardList, Search } from "lucide-react";
import { api, toQuery } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { BOOKING_STATUSES } from "@/lib/constants";
import { formatCurrency, formatDate } from "@/lib/utils";
import PageHeader from "@/components/common/PageHeader";
import StatusBadge from "@/components/common/StatusBadge";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import Pagination from "@/components/common/Pagination";
import Modal from "@/components/common/Modal";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import BookingDetails from "@/components/dashboard/BookingDetails";
import { TableSkeleton } from "@/components/common/Skeleton";

export default function ManagerBookings() {
  const [status, setStatus] = useState("Pending");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [view, setView] = useState(null);
  const [decision, setDecision] = useState(null); // { booking, action }
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  const { data, loading, error, reload } = useApi(`/bookings/manager${toQuery({ status, search, page, limit: 10 })}`);

  async function openDetails(b) {
    try {
      setView(await api.get(`/bookings/${b._id}`));
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function decide() {
    setBusy(true);
    try {
      await api.patch(`/bookings/${decision.booking._id}/decision`, { action: decision.action, note });
      toast.success(decision.action === "accept" ? "Booking accepted." : "Booking rejected.");
      setDecision(null);
      setView(null);
      setNote("");
      reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="Booking requests" subtitle="Review customer requests and accept or reject them." />
      <div className="card mb-5 grid gap-4 p-4 sm:grid-cols-[1fr_14rem_auto] sm:items-end">
        <div>
          <label className="label" htmlFor="s">Search by customer name</label>
          <div className="relative"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" /><input id="s" className="input pl-9" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} /></div>
        </div>
        <div>
          <label className="label" htmlFor="st">Status</label>
          <select id="st" className="input" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            <option value="">All statuses</option>
            {BOOKING_STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <button className="btn-outline" onClick={() => { setSearch(""); setStatus(""); setPage(1); }}>Clear</button>
      </div>

      {loading ? <TableSkeleton /> : error ? <ErrorState message={error} onRetry={reload} /> : data.data.length === 0 ? (
        <EmptyState icon={ClipboardList} title="No booking requests found" text="New requests from customers will appear here." />
      ) : (
        <>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Customer</th><th>Package</th><th>Event</th><th>Location</th><th>Guests</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {data.data.map((b) => (
                  <tr key={b._id}>
                    <td className="font-semibold">{b.customerName}</td>
                    <td>{b.snapshot.packageName}</td>
                    <td className="whitespace-nowrap">{b.eventType}<br /><span className="text-xs text-ink-soft">{formatDate(b.eventDate)}</span></td>
                    <td className="max-w-[180px] truncate" title={b.eventLocation}>{b.eventLocation}</td>
                    <td>{b.guestCount}</td>
                    <td className="whitespace-nowrap font-semibold">{formatCurrency(b.totalAmount)}</td>
                    <td><StatusBadge status={b.status} /></td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn-outline btn-sm" onClick={() => openDetails(b)}>View</button>
                        {b.status === "Pending" && (<>
                          <button className="btn-primary btn-sm" onClick={() => setDecision({ booking: b, action: "accept" })}>Accept</button>
                          <button className="btn-danger btn-sm" onClick={() => setDecision({ booking: b, action: "reject" })}>Reject</button>
                        </>)}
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

      <Modal open={Boolean(view)} onClose={() => setView(null)} title="Booking details" wide>
        {view && (<>
          <BookingDetails booking={view} showCustomer />
          {view.status === "Pending" && (
            <div className="mt-6 flex justify-end gap-3 border-t border-line pt-4">
              <button className="btn-danger" onClick={() => setDecision({ booking: view, action: "reject" })}>Reject</button>
              <button className="btn-primary" onClick={() => setDecision({ booking: view, action: "accept" })}>Accept booking</button>
            </div>
          )}
        </>)}
      </Modal>

      <ConfirmDialog
        open={Boolean(decision)}
        danger={decision?.action === "reject"}
        loading={busy}
        title={decision?.action === "accept" ? "Accept this booking?" : "Reject this booking?"}
        message={decision?.action === "accept" ? "The booking becomes Confirmed. The customer pays only after the event is completed." : "The customer will be notified that you cannot take this booking."}
        confirmText={decision?.action === "accept" ? "Accept" : "Reject"}
        onConfirm={decide}
        onCancel={() => setDecision(null)}
      />
    </>
  );
}
