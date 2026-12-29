"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { ClipboardList, Flag } from "lucide-react";
import { api, toQuery } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { BOOKING_STATUSES } from "@/lib/constants";
import { formatCurrency, formatDate } from "@/lib/utils";
import PageHeader from "@/components/common/PageHeader";
import StatusBadge, { PaymentBadge } from "@/components/common/StatusBadge";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import Pagination from "@/components/common/Pagination";
import Modal from "@/components/common/Modal";
import BookingDetails from "@/components/dashboard/BookingDetails";
import { TableSkeleton } from "@/components/common/Skeleton";

export default function AdminBookings() {
  const [f, setF] = useState({ search: "", managerId: "", status: "", paymentStatus: "", dateFrom: "", dateTo: "", flagged: "" });
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [view, setView] = useState(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => { const t = setTimeout(() => { setDebouncedSearch(f.search); setPage(1); }, 400); return () => clearTimeout(t); }, [f.search]);
  const managers = useApi("/admin/managers");
  const { data, loading, error, reload } = useApi(`/bookings/admin${toQuery({ ...f, search: debouncedSearch, page, limit: 10 })}`);

  const set = (key) => (e) => { setF((s) => ({ ...s, [key]: e.target.value })); setPage(1); };

  async function openDetails(b) {
    try { setView(await api.get(`/bookings/${b._id}`)); setNote(""); } catch (err) { toast.error(err.message); }
  }

  async function act(fn, success) {
    setBusy(true);
    try { await fn(); toast.success(success); setView(null); reload(); } catch (err) { toast.error(err.message); } finally { setBusy(false); }
  }

  return (
    <>
      <PageHeader title="All bookings" subtitle="Monitor bookings and handle reported or suspicious activity." />
      <div className="card mb-5 grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div><label className="label" htmlFor="bs">Customer name</label><input id="bs" className="input" value={f.search} onChange={(e) => setF({ ...f, search: e.target.value })} /></div>
        <div><label className="label" htmlFor="bm">Catering manager</label><select id="bm" className="input" value={f.managerId} onChange={set("managerId")}><option value="">All</option>{(managers.data || []).map((m) => <option key={m.id} value={m.id}>{m.businessName || m.name}</option>)}</select></div>
        <div><label className="label" htmlFor="bst">Booking status</label><select id="bst" className="input" value={f.status} onChange={set("status")}><option value="">All</option>{BOOKING_STATUSES.map((s) => <option key={s}>{s}</option>)}</select></div>
        <div><label className="label" htmlFor="bps">Payment status</label><select id="bps" className="input" value={f.paymentStatus} onChange={set("paymentStatus")}><option value="">All</option>{["Pending", "Paid", "Failed", "Refunded"].map((s) => <option key={s}>{s}</option>)}</select></div>
        <div><label className="label" htmlFor="bdf">Event date from</label><input id="bdf" type="date" className="input" value={f.dateFrom} onChange={set("dateFrom")} /></div>
        <div><label className="label" htmlFor="bdt">Event date to</label><input id="bdt" type="date" className="input" value={f.dateTo} onChange={set("dateTo")} /></div>
        <div><label className="label" htmlFor="bfl">Issues</label><select id="bfl" className="input" value={f.flagged} onChange={set("flagged")}><option value="">All bookings</option><option value="true">Reported / flagged only</option></select></div>
        <div className="flex items-end"><button className="btn-outline w-full" onClick={() => { setF({ search: "", managerId: "", status: "", paymentStatus: "", dateFrom: "", dateTo: "", flagged: "" }); setPage(1); }}>Clear filters</button></div>
      </div>

      {loading ? <TableSkeleton /> : error ? <ErrorState message={error} onRetry={reload} /> : data.data.length === 0 ? <EmptyState icon={ClipboardList} title="No bookings match" /> : (<>
        <div className="table-wrap"><table className="table">
          <thead><tr><th>Booking</th><th>Customer</th><th>Caterer</th><th>Event date</th><th>Total</th><th>Status</th><th>Payment</th><th /></tr></thead>
          <tbody>{data.data.map((b) => (
            <tr key={b._id}>
              <td><p className="font-mono text-xs">{b.bookingCode}</p><p className="text-xs text-ink-soft">{b.snapshot.packageName}</p></td>
              <td className="font-semibold">{b.customerName}{(b.flagged || b.reported) && <Flag className="ml-1.5 inline h-3.5 w-3.5 text-chili-500" aria-label="Flagged" />}</td>
              <td>{b.snapshot.businessName}</td><td className="whitespace-nowrap">{formatDate(b.eventDate)}</td>
              <td className="whitespace-nowrap font-semibold">{formatCurrency(b.totalAmount)}</td>
              <td><StatusBadge status={b.status} /></td><td><PaymentBadge booking={b} /></td>
              <td><button className="btn-outline btn-sm" onClick={() => openDetails(b)}>View</button></td>
            </tr>
          ))}</tbody>
        </table></div>
        <Pagination page={data.pagination.page} totalPages={data.pagination.totalPages} onChange={setPage} />
      </>)}

      <Modal open={Boolean(view)} onClose={() => setView(null)} title="Booking details" wide>
        {view && (<>
          <BookingDetails booking={view} showCustomer />
          <div className="mt-6 space-y-3 border-t border-line pt-4">
            <label className="label" htmlFor="admin-note">Admin note / reason</label>
            <input id="admin-note" className="input" value={note} maxLength={300} onChange={(e) => setNote(e.target.value)} placeholder="Why are you flagging or cancelling this booking?" />
            <div className="flex flex-wrap justify-end gap-3">
              {view.flagged || view.reported ? (
                <button className="btn-outline" disabled={busy} onClick={() => act(() => api.patch(`/bookings/${view._id}/flag`, { flagged: false }), "Flag cleared.")}>Clear flag</button>
              ) : (
                <button className="btn-outline" disabled={busy} onClick={() => act(() => api.patch(`/bookings/${view._id}/flag`, { flagged: true, note }), "Booking flagged.")}><Flag className="h-4 w-4" /> Flag booking</button>
              )}
              {["Pending", "Confirmed", "Preparation", "In Progress"].includes(view.status) && view.paymentStatus !== "Paid" && (
                <button className="btn-danger" disabled={busy} onClick={() => act(() => api.patch(`/bookings/${view._id}/admin-cancel`, { reason: note }), "Booking cancelled.")}>Cancel booking</button>
              )}
            </div>
          </div>
        </>)}
      </Modal>
    </>
  );
}
