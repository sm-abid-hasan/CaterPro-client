"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Eye, EyeOff, Package, Pencil, Trash2 } from "lucide-react";
import { api, toQuery } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { formatCurrency, formatDate } from "@/lib/utils";
import { MENU_CATEGORIES } from "@/lib/constants";
import PageHeader from "@/components/common/PageHeader";
import StatusBadge from "@/components/common/StatusBadge";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import Pagination from "@/components/common/Pagination";
import Modal from "@/components/common/Modal";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import SafeImage from "@/components/common/SafeImage";
import { TableSkeleton } from "@/components/common/Skeleton";

export default function AdminPackages() {
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [category, setCategory] = useState("");
  const [visibility, setVisibility] = useState("");
  const [page, setPage] = useState(1);
  const [view, setView] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => { const t = setTimeout(() => { setDebounced(search); setPage(1); }, 400); return () => clearTimeout(t); }, [search]);
  const categories = useApi("/categories");
  const { data, loading, error, reload } = useApi(`/packages/admin/all${toQuery({ search: debounced, category, visibility, page, limit: 10 })}`);

  async function toggleVisibility(p) {
    try {
      const res = await api.patch(`/packages/${p._id}/visibility`, { visibility: p.visibility === "hidden" ? "visible" : "hidden" });
      toast.success(res.message);
      reload();
    } catch (err) { toast.error(err.message); }
  }

  async function remove() {
    setBusy(true);
    try {
      const res = await api.delete(`/packages/${deleteTarget._id}`);
      toast.success(res.message);
      setDeleteTarget(null);
      reload();
    } catch (err) { toast.error(err.message); } finally { setBusy(false); }
  }

  return (
    <>
      <PageHeader title="All catering packages" subtitle="Review, edit, hide or remove packages from any caterer." />
      <div className="card mb-5 grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_auto] lg:items-end">
        <div><label className="label" htmlFor="ps">Search</label><input id="ps" className="input" placeholder="Package or caterer name" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        <div><label className="label" htmlFor="pc">Category</label><select id="pc" className="input" value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }}><option value="">All</option>{(categories.data || []).map((c) => <option key={c._id}>{c.name}</option>)}</select></div>
        <div><label className="label" htmlFor="pv">Visibility</label><select id="pv" className="input" value={visibility} onChange={(e) => { setVisibility(e.target.value); setPage(1); }}><option value="">All</option><option value="visible">Visible</option><option value="hidden">Hidden</option></select></div>
        <button className="btn-outline" onClick={() => { setSearch(""); setCategory(""); setVisibility(""); }}>Clear</button>
      </div>

      {loading ? <TableSkeleton /> : error ? <ErrorState message={error} onRetry={reload} /> : data.data.length === 0 ? <EmptyState icon={Package} title="No packages found" /> : (<>
        <div className="table-wrap"><table className="table">
          <thead><tr><th>Package</th><th>Caterer</th><th>Category</th><th>Price</th><th>Visibility</th><th>Actions</th></tr></thead>
          <tbody>{data.data.map((p) => (
            <tr key={p._id}>
              <td><div className="flex items-center gap-3"><div className="h-12 w-16 shrink-0 overflow-hidden rounded-md"><SafeImage src={p.image} alt="" className="h-full w-full object-cover" /></div><span className="font-semibold">{p.name}</span></div></td>
              <td>{p.businessName}</td><td>{p.category}</td><td className="whitespace-nowrap font-semibold">{formatCurrency(p.pricePerPerson)}</td>
              <td><StatusBadge status={p.visibility === "hidden" ? "Hidden" : "Visible"} /></td>
              <td><div className="flex gap-2">
                <button className="btn-outline btn-sm" onClick={() => setView(p)} aria-label="View details"><Eye className="h-4 w-4" /></button>
                <Link href={`/dashboard/admin/packages/${p._id}/edit`} className="btn-outline btn-sm" aria-label="Edit"><Pencil className="h-4 w-4" /></Link>
                <button className="btn-outline btn-sm" onClick={() => toggleVisibility(p)} aria-label="Toggle visibility">{p.visibility === "hidden" ? "Show" : <EyeOff className="h-4 w-4" />}</button>
                <button className="btn-danger btn-sm" onClick={() => setDeleteTarget(p)} aria-label="Delete"><Trash2 className="h-4 w-4" /></button>
              </div></td>
            </tr>
          ))}</tbody>
        </table></div>
        <Pagination page={data.pagination.page} totalPages={data.pagination.totalPages} onChange={setPage} />
      </>)}

      <Modal open={Boolean(view)} onClose={() => setView(null)} title={view?.name || ""} wide>
        {view && (<div className="space-y-4 text-sm">
          <div className="h-48 overflow-hidden rounded-lg"><SafeImage src={view.image} alt={view.name} className="h-full w-full object-cover" /></div>
          <p className="text-ink-soft">{view.description}</p>
          <p className="leader"><span>Price per person</span><strong>{formatCurrency(view.pricePerPerson)}</strong></p>
          <p className="leader"><span>Minimum guests</span><strong>{view.minGuests}</strong></p>
          <p className="leader"><span>Created</span><strong>{formatDate(view.createdAt)}</strong></p>
          {MENU_CATEGORIES.map((cat) => { const items = view.menuItems.filter((m) => m.category === cat); return items.length ? <div key={cat}><p className="mb-1 font-bold text-pine-700">{cat}</p><ul className="grid gap-1.5 sm:grid-cols-2">{items.map((m) => <li key={m.id} className="rounded-lg border border-line p-2">{m.name}</li>)}</ul></div> : null; })}
        </div>)}
      </Modal>

      <ConfirmDialog open={Boolean(deleteTarget)} danger loading={busy} title="Remove this package?" message={`"${deleteTarget?.name}" will be removed from the platform. Existing booking records stay safe.`} confirmText="Remove package" onConfirm={remove} onCancel={() => setDeleteTarget(null)} />
    </>
  );
}
