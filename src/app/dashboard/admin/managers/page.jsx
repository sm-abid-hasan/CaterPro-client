"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { Plus, Store } from "lucide-react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { formatCurrency, formatDate } from "@/lib/utils";
import PageHeader from "@/components/common/PageHeader";
import StatusBadge from "@/components/common/StatusBadge";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import Modal from "@/components/common/Modal";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import PageLoader from "@/components/common/PageLoader";
import { TableSkeleton } from "@/components/common/Skeleton";

export default function AdminManagers() {
  const [search, setSearch] = useState("");
  const { data, loading, error, reload } = useApi(`/admin/managers${search ? `?search=${encodeURIComponent(search)}` : ""}`);
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ email: "", businessName: "" });
  const [busy, setBusy] = useState(false);
  const [statusTarget, setStatusTarget] = useState(null);
  const [detailId, setDetailId] = useState(null);
  const detail = useApi(detailId ? `/admin/managers/${detailId}` : null);

  async function addManager(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await api.post("/admin/managers", form);
      toast.success(res.message);
      setAddOpen(false);
      setForm({ email: "", businessName: "" });
      reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function toggleStatus() {
    setBusy(true);
    try {
      const res = await api.patch(`/admin/managers/${statusTarget._id || statusTarget.id}/status`, { isActive: !statusTarget.isActive });
      toast.success(res.message);
      setStatusTarget(null);
      reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="Catering managers" subtitle="Authorize and manage catering partners." action={<button className="btn-primary" onClick={() => setAddOpen(true)}><Plus className="h-4 w-4" /> Add manager</button>} />
      <div className="card mb-5 p-4 sm:w-96">
        <label className="label" htmlFor="ms">Search managers</label>
        <input id="ms" className="input" placeholder="Name or email" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {loading ? <TableSkeleton /> : error ? <ErrorState message={error} onRetry={reload} /> : data.length === 0 ? (
        <EmptyState icon={Store} title="No catering managers yet" text="Ask a partner to register, then authorize them with the Add manager button." />
      ) : (
        <div className="table-wrap"><table className="table">
          <thead><tr><th>Manager</th><th>Business</th><th>Packages</th><th>Bookings</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>{data.map((m) => (
            <tr key={m.id}>
              <td><p className="font-semibold">{m.name}</p><p className="text-xs text-ink-soft">{m.email}</p></td>
              <td>{m.businessName || "-"}</td><td>{m.packageCount}</td><td>{m.bookingCount}</td>
              <td><StatusBadge status={m.isActive ? "Active" : "Inactive"} /></td>
              <td><div className="flex gap-2">
                <button className="btn-outline btn-sm" onClick={() => setDetailId(m.id)}>View</button>
                <button className={`${m.isActive ? "btn-danger" : "btn-primary"} btn-sm`} onClick={() => setStatusTarget({ ...m, _id: m.id })}>{m.isActive ? "Deactivate" : "Activate"}</button>
              </div></td>
            </tr>
          ))}</tbody>
        </table></div>
      )}

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Authorize a catering manager">
        <form onSubmit={addManager} className="space-y-4">
          <p className="text-sm text-ink-soft">The person must already have a CaterPro account. Enter their email to give them the Catering Manager role.</p>
          <div><label className="label" htmlFor="am-email">Email address</label><input id="am-email" type="email" required className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div><label className="label" htmlFor="am-biz">Business name (optional)</label><input id="am-biz" className="input" value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} /></div>
          <div className="flex justify-end gap-3"><button type="button" className="btn-outline" onClick={() => setAddOpen(false)}>Cancel</button><button className="btn-primary" disabled={busy}>Authorize manager</button></div>
        </form>
      </Modal>

      <ConfirmDialog open={Boolean(statusTarget)} danger={statusTarget?.isActive} loading={busy} title={statusTarget?.isActive ? "Deactivate this manager?" : "Activate this manager?"} message={statusTarget?.isActive ? "They will be logged out and their packages will be hidden from customers." : "They will be able to log in again and their packages become visible."} confirmText={statusTarget?.isActive ? "Deactivate" : "Activate"} onConfirm={toggleStatus} onCancel={() => setStatusTarget(null)} />

      <Modal open={Boolean(detailId)} onClose={() => setDetailId(null)} title="Manager details" wide>
        {detail.loading ? <PageLoader /> : detail.data && (
          <div className="space-y-5 text-sm">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-line p-4"><p className="font-bold">{detail.data.manager.name}</p><p className="text-ink-soft">{detail.data.manager.email}</p><p className="text-ink-soft">{detail.data.manager.phone || "No phone"}</p></div>
              <div className="rounded-xl border border-line p-4"><p className="font-bold">{detail.data.business?.businessName || "No business profile"}</p><p className="text-ink-soft">{detail.data.business?.address}</p><p className="mt-1 font-semibold">Revenue: {formatCurrency(detail.data.revenue)}</p></div>
            </div>
            <div><h3 className="mb-2 font-bold">Packages ({detail.data.packages.length})</h3>
              {detail.data.packages.length === 0 ? <p className="text-ink-soft">No packages.</p> : <ul className="space-y-1.5">{detail.data.packages.map((p) => <li key={p._id} className="leader"><span>{p.name}</span><span className="font-semibold">{formatCurrency(p.pricePerPerson)}</span></li>)}</ul>}</div>
            <div><h3 className="mb-2 font-bold">Recent bookings ({detail.data.totalBookings} total)</h3>
              {detail.data.bookings.length === 0 ? <p className="text-ink-soft">No bookings.</p> : <ul className="space-y-1.5">{detail.data.bookings.slice(0, 8).map((b) => <li key={b._id} className="flex items-center justify-between gap-3"><span>{b.customerName} &middot; {formatDate(b.eventDate)}</span><StatusBadge status={b.status} /></li>)}</ul>}</div>
          </div>
        )}
      </Modal>
    </>
  );
}
