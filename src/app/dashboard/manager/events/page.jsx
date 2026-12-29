"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { CalendarDays } from "lucide-react";
import { api, toQuery } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { EVENT_FLOW } from "@/lib/constants";
import { formatCurrency, formatDate } from "@/lib/utils";
import PageHeader from "@/components/common/PageHeader";
import StatusBadge, { PaymentBadge } from "@/components/common/StatusBadge";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import Pagination from "@/components/common/Pagination";
import Modal from "@/components/common/Modal";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import BookingDetails from "@/components/dashboard/BookingDetails";
import { TableSkeleton } from "@/components/common/Skeleton";

const TABS = [
  { label: "All events", status: "Confirmed,Preparation,In Progress,Completed" },
  { label: "Upcoming", status: "Confirmed" },
  { label: "Ongoing", status: "Preparation,In Progress" },
  { label: "Completed", status: "Completed" },
];

export default function ManagerEvents() {
  const [tab, setTab] = useState(0);
  const [page, setPage] = useState(1);
  const [view, setView] = useState(null);
  const [advance, setAdvance] = useState(null);
  const [busy, setBusy] = useState(false);

  const { data, loading, error, reload } = useApi(`/bookings/manager${toQuery({ status: TABS[tab].status, page, limit: 10 })}`);
  const nextStatus = (b) => EVENT_FLOW[EVENT_FLOW.indexOf(b.status) + 1];

  async function openDetails(b) {
    try { setView(await api.get(`/bookings/${b._id}`)); } catch (err) { toast.error(err.message); }
  }

  async function moveNext() {
    setBusy(true);
    try {
      await api.patch(`/bookings/${advance._id}/progress`, { status: nextStatus(advance) });
      toast.success(`Event moved to ${nextStatus(advance)}.`);
      setAdvance(null);
      reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="Confirmed events" subtitle="Update progress as you prepare and deliver each event." />
      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {TABS.map((t, i) => (
          <button key={t.label} role="tab" aria-selected={tab === i} onClick={() => { setTab(i); setPage(1); }} className={`rounded-lg px-4 py-2 text-sm font-semibold ${tab === i ? "bg-pine-700 text-white" : "bg-white text-pine-700 hover:bg-pine-50 border border-line"}`}>{t.label}</button>
        ))}
      </div>

      {loading ? <TableSkeleton /> : error ? <ErrorState message={error} onRetry={reload} /> : data.data.length === 0 ? (
        <EmptyState icon={CalendarDays} title="No events here" text="Accepted bookings show up as events." />
      ) : (
        <>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Customer</th><th>Package</th><th>Date &amp; place</th><th>Guests</th><th>Total</th><th>Progress</th><th>Payment</th><th>Actions</th></tr></thead>
              <tbody>
                {data.data.map((b) => (
                  <tr key={b._id}>
                    <td><p className="font-semibold">{b.customerName}</p><p className="text-xs text-ink-soft">{b.customerPhone}</p></td>
                    <td>{b.snapshot.packageName}</td>
                    <td><p className="whitespace-nowrap">{formatDate(b.eventDate)}</p><p className="max-w-[170px] truncate text-xs text-ink-soft" title={b.eventLocation}>{b.eventLocation}</p></td>
                    <td>{b.guestCount}</td>
                    <td className="whitespace-nowrap font-semibold">{formatCurrency(b.totalAmount)}</td>
                    <td><StatusBadge status={b.status} /></td>
                    <td><PaymentBadge booking={b} /></td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn-outline btn-sm" onClick={() => openDetails(b)}>View</button>
                        {nextStatus(b) && <button className="btn-primary btn-sm whitespace-nowrap" onClick={() => setAdvance(b)}>Mark {nextStatus(b)}</button>}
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

      <Modal open={Boolean(view)} onClose={() => setView(null)} title="Event details" wide>{view && <BookingDetails booking={view} showCustomer />}</Modal>

      <ConfirmDialog
        open={Boolean(advance)}
        loading={busy}
        title={advance ? `Mark as ${nextStatus(advance)}?` : ""}
        message={advance && nextStatus(advance) === "Completed" ? "This tells the customer the service is delivered and lets them pay the full amount. You cannot mark it as paid yourself." : "The customer will be notified about this progress update."}
        confirmText="Yes, update"
        onConfirm={moveNext}
        onCancel={() => setAdvance(null)}
      />
    </>
  );
}
