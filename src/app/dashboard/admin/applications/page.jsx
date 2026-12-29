"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { UserCheck } from "lucide-react";
import { api, toQuery } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { formatDate } from "@/lib/utils";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import Pagination from "@/components/common/Pagination";
import Modal from "@/components/common/Modal";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import StatusBadge from "@/components/common/StatusBadge";
import { TableSkeleton } from "@/components/common/Skeleton";

const TABS = [
  { key: "pending", label: "Pending" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected" },
];

export default function AdminApplications() {
  const [status, setStatus] = useState("pending");
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [page, setPage] = useState(1);
  const [view, setView] = useState(null);
  const [approveTarget, setApproveTarget] = useState(null);
  const [rejectTarget, setRejectTarget] = useState(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => { const t = setTimeout(() => { setDebounced(search); setPage(1); }, 400); return () => clearTimeout(t); }, [search]);
  const { data, loading, error, reload } = useApi(`/admin/applications${toQuery({ status, search: debounced, page, limit: 10 })}`);

  async function run(action, success) {
    setBusy(true);
    try {
      await action();
      toast.success(success);
      setApproveTarget(null);
      setRejectTarget(null);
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
      <PageHeader title="Manager applications" subtitle="Approve people who want to become catering managers." />

      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {TABS.map((t) => (
          <button key={t.key} role="tab" aria-selected={status === t.key} onClick={() => { setStatus(t.key); setPage(1); }} className={`rounded-lg border px-4 py-2 text-sm font-semibold ${status === t.key ? "border-pine-700 bg-pine-700 text-white" : "border-line bg-white text-pine-700 hover:bg-pine-50"}`}>
            {t.label} {data?.counts ? `(${data.counts[t.key]})` : ""}
          </button>
        ))}
      </div>
      <div className="card mb-5 p-4 sm:w-96">
        <label className="label" htmlFor="as">Search applicant or business</label>
        <input id="as" className="input" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {loading && !data ? <TableSkeleton /> : error ? <ErrorState message={error} onRetry={reload} /> : data.data.length === 0 ? (
        <EmptyState icon={UserCheck} title={`No ${status} applications`} text={status === "pending" ? "New partner applications will appear here." : ""} />
      ) : (
        <>
          <div className="table-wrap"><table className="table">
            <thead><tr><th>Applicant</th><th>Business</th><th>Phone</th><th>Applied</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>{data.data.map((a) => (
              <tr key={a._id}>
                <td><p className="font-semibold">{a.name}</p><p className="text-xs text-ink-soft">{a.email}</p></td>
                <td>{a.businessName}</td>
                <td>{a.phone}</td>
                <td className="whitespace-nowrap">{formatDate(a.createdAt)}</td>
                <td><StatusBadge status={a.status === "approved" ? "Active" : a.status === "rejected" ? "Rejected" : "Pending"} label={a.status[0].toUpperCase() + a.status.slice(1)} /></td>
                <td><div className="flex gap-2">
                  <button className="btn-outline btn-sm" onClick={() => setView(a)}>View</button>
                  {a.status === "pending" && (<>
                    <button className="btn-primary btn-sm" onClick={() => setApproveTarget(a)}>Approve</button>
                    <button className="btn-danger btn-sm" onClick={() => setRejectTarget(a)}>Reject</button>
                  </>)}
                </div></td>
              </tr>
            ))}</tbody>
          </table></div>
          <Pagination page={data.pagination.page} totalPages={data.pagination.totalPages} onChange={setPage} />
        </>
      )}

      <Modal open={Boolean(view)} onClose={() => setView(null)} title="Application details">
        {view && (
          <div className="space-y-3 text-sm">
            {[["Applicant", view.name], ["Email", view.email], ["Business name", view.businessName], ["Business phone", view.phone], ["Business address", view.address], ["Applied on", formatDate(view.createdAt)]].map(([k, v]) => (
              <p key={k} className="leader"><span className="text-ink-soft">{k}</span><span className="text-right font-semibold">{v}</span></p>
            ))}
            {view.description && <div className="rounded-lg bg-paper p-3"><p className="font-semibold">About the business</p><p className="mt-1 whitespace-pre-line text-ink-soft">{view.description}</p></div>}
            {view.adminNote && <p className="rounded-lg bg-chili-50 p-3 text-chili-700">Rejection note: {view.adminNote}</p>}
          </div>
        )}
      </Modal>

      <ConfirmDialog open={Boolean(approveTarget)} loading={busy} title="Approve this application?" message={approveTarget ? `${approveTarget.name} will become a Catering Manager and can create packages and receive bookings.` : ""} confirmText="Approve" onConfirm={() => run(() => api.patch(`/admin/applications/${approveTarget._id}/approve`), "Application approved. The user is now a manager.")} onCancel={() => setApproveTarget(null)} />

      <Modal open={Boolean(rejectTarget)} onClose={() => setRejectTarget(null)} title="Reject this application?">
        <form onSubmit={(e) => { e.preventDefault(); run(() => api.patch(`/admin/applications/${rejectTarget._id}/reject`, { note }), "Application rejected."); }} className="space-y-4">
          <p className="text-sm text-ink-soft">The applicant will be notified and can apply again.</p>
          <div><label className="label" htmlFor="rn">Reason (optional)</label><input id="rn" className="input" maxLength={300} value={note} onChange={(e) => setNote(e.target.value)} /></div>
          <div className="flex justify-end gap-3"><button type="button" className="btn-outline" onClick={() => setRejectTarget(null)}>Cancel</button><button className="btn-danger" disabled={busy}>Reject application</button></div>
        </form>
      </Modal>
    </>
  );
}
