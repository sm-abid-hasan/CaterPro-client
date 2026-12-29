"use client";
import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Eye, Package, Pencil, Plus, Trash2 } from "lucide-react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { formatCurrency } from "@/lib/utils";
import { MENU_CATEGORIES } from "@/lib/constants";
import PageHeader from "@/components/common/PageHeader";
import StatusBadge from "@/components/common/StatusBadge";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import Modal from "@/components/common/Modal";
import SafeImage from "@/components/common/SafeImage";
import { TableSkeleton } from "@/components/common/Skeleton";

export default function ManagerPackages() {
  const { data, loading, error, reload } = useApi("/packages/mine");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [menuTarget, setMenuTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  async function remove() {
    setBusy(true);
    try {
      const res = await api.delete(`/packages/${deleteTarget._id}`);
      toast.success(res.message);
      setDeleteTarget(null);
      reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="My catering packages" subtitle="Create packages with their own menu items." action={<Link href="/dashboard/manager/packages/new" className="btn-primary"><Plus className="h-4 w-4" /> New package</Link>} />

      {loading ? <TableSkeleton /> : error ? <ErrorState message={error} onRetry={reload} /> : data.length === 0 ? (
        <EmptyState icon={Package} title="You have no packages yet" text="Create your first package so customers can start booking." action={<Link href="/dashboard/manager/packages/new" className="btn-primary">Create a package</Link>} />
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Package</th><th>Category</th><th>Price / person</th><th>Min guests</th><th>Bookings</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {data.map((p) => (
                <tr key={p._id}>
                  <td><div className="flex items-center gap-3"><div className="h-12 w-16 shrink-0 overflow-hidden rounded-md"><SafeImage src={p.image} alt="" className="h-full w-full object-cover" /></div><span className="font-semibold">{p.name}</span></div></td>
                  <td>{p.category}</td>
                  <td className="whitespace-nowrap font-semibold">{formatCurrency(p.pricePerPerson)}</td>
                  <td>{p.minGuests}</td>
                  <td>{p.bookingCount}</td>
                  <td><div className="flex flex-col gap-1"><StatusBadge status={p.isAvailable ? "Available" : "Unavailable"} />{p.visibility === "hidden" && <StatusBadge status="Hidden" label="Hidden by admin" />}</div></td>
                  <td>
                    <div className="flex gap-2">
                      <button className="btn-outline btn-sm" onClick={() => setMenuTarget(p)} aria-label={`View menu of ${p.name}`}><Eye className="h-4 w-4" /> Menu</button>
                      <Link className="btn-outline btn-sm" href={`/dashboard/manager/packages/${p._id}/edit`} aria-label={`Edit ${p.name}`}><Pencil className="h-4 w-4" /></Link>
                      <button className="btn-danger btn-sm" onClick={() => setDeleteTarget(p)} aria-label={`Delete ${p.name}`}><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog open={Boolean(deleteTarget)} danger loading={busy} title="Delete this package?" message={`"${deleteTarget?.name}" will be removed from the website. Bookings that already exist keep their history.`} confirmText="Delete package" onConfirm={remove} onCancel={() => setDeleteTarget(null)} />

      <Modal open={Boolean(menuTarget)} onClose={() => setMenuTarget(null)} title={`Menu: ${menuTarget?.name || ""}`} wide>
        {MENU_CATEGORIES.map((cat) => {
          const items = (menuTarget?.menuItems || []).filter((m) => m.category === cat);
          if (!items.length) return null;
          return (
            <div key={cat} className="mb-4">
              <p className="mb-1.5 text-sm font-bold text-pine-700">{cat}</p>
              <ul className="grid gap-2 sm:grid-cols-2">{items.map((m) => <li key={m.id} className="rounded-lg border border-line p-2.5 text-sm"><p className="font-semibold">{m.name}</p>{m.description && <p className="text-xs text-ink-soft">{m.description}</p>}</li>)}</ul>
            </div>
          );
        })}
      </Modal>
    </>
  );
}
