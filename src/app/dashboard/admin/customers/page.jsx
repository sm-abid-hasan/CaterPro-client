"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Users } from "lucide-react";
import { api, toQuery } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { useSession } from "@/lib/auth-client";
import { formatCurrency, formatDate } from "@/lib/utils";
import PageHeader from "@/components/common/PageHeader";
import StatusBadge from "@/components/common/StatusBadge";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import Pagination from "@/components/common/Pagination";
import Modal from "@/components/common/Modal";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import PageLoader from "@/components/common/PageLoader";
import { TableSkeleton } from "@/components/common/Skeleton";
import { Avatar } from "@/components/layout/Navbar";

export default function AdminCustomers() {
  const { data: session } = useSession();
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [role, setRole] = useState("customer");
  const [page, setPage] = useState(1);
  const [roleChange, setRoleChange] = useState(null);
  const [busy, setBusy] = useState(false);
  const [detailId, setDetailId] = useState(null);

  useEffect(() => { const t = setTimeout(() => { setDebounced(search); setPage(1); }, 400); return () => clearTimeout(t); }, [search]);

  const { data, loading, error, reload } = useApi(`/admin/users${toQuery({ search: debounced, role, page, limit: 10 })}`);
  const detail = useApi(detailId ? `/admin/users/${detailId}` : null);

  async function changeRole() {
    setBusy(true);
    try {
      const res = await api.patch(`/admin/users/${roleChange.user.id}/role`, { role: roleChange.role });
      toast.success(res.message);
      setRoleChange(null);
      reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="Customers" subtitle="Search users and change their roles." />
      <div className="card mb-5 grid gap-4 p-4 sm:grid-cols-[1fr_14rem]">
        <div><label className="label" htmlFor="cs">Search by name or email</label><input id="cs" className="input" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        <div><label className="label" htmlFor="cr">Show</label>
          <select id="cr" className="input" value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }}>
            <option value="customer">Customers</option><option value="manager">Managers</option><option value="admin">Admins</option><option value="">All users</option>
          </select></div>
      </div>

      {loading ? <TableSkeleton /> : error ? <ErrorState message={error} onRetry={reload} /> : data.data.length === 0 ? <EmptyState icon={Users} title="No users found" text="Try a different search." /> : (<>
        <div className="table-wrap"><table className="table">
          <thead><tr><th>User</th><th>Phone</th><th>Role</th><th>Joined</th><th>Actions</th></tr></thead>
          <tbody>{data.data.map((u) => (
            <tr key={u.id}>
              <td><div className="flex items-center gap-3"><Avatar user={u} size="h-9 w-9" /><div><p className="font-semibold">{u.name}</p><p className="text-xs text-ink-soft">{u.email}</p></div></div></td>
              <td>{u.phone || "-"}</td>
              <td><StatusBadge status={u.role} /></td>
              <td className="whitespace-nowrap">{formatDate(u.createdAt)}</td>
              <td><div className="flex flex-wrap items-center gap-2">
                <button className="btn-outline btn-sm" onClick={() => setDetailId(u.id)}>View</button>
                <label className="sr-only" htmlFor={`role-${u.id}`}>Change role for {u.name}</label>
                <select id={`role-${u.id}`} className="input w-32 py-1.5 text-xs" value={u.role} disabled={u.id === session?.user?.id} onChange={(e) => e.target.value !== u.role && setRoleChange({ user: u, role: e.target.value })}>
                  <option value="customer">Customer</option><option value="manager">Manager</option><option value="admin">Admin</option>
                </select>
              </div></td>
            </tr>
          ))}</tbody>
        </table></div>
        <Pagination page={data.pagination.page} totalPages={data.pagination.totalPages} onChange={setPage} />
      </>)}

      <ConfirmDialog open={Boolean(roleChange)} danger={roleChange?.role === "admin"} loading={busy} title="Change this user's role?" message={roleChange ? `${roleChange.user.name} will become a ${roleChange.role}. ${roleChange.role === "admin" ? "Admins have full control of the platform." : ""}` : ""} confirmText="Change role" onConfirm={changeRole} onCancel={() => setRoleChange(null)} />

      <Modal open={Boolean(detailId)} onClose={() => setDetailId(null)} title="User details">
        {detail.loading ? <PageLoader /> : detail.data && (
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3"><Avatar user={detail.data.user} size="h-14 w-14" /><div><p className="text-lg font-bold">{detail.data.user.name}</p><StatusBadge status={detail.data.user.role} /></div></div>
            {[["Email", detail.data.user.email], ["Phone", detail.data.user.phone || "-"], ["Address", detail.data.user.address || "-"], ["Joined", formatDate(detail.data.user.createdAt)], ["Total bookings", detail.data.bookingCount], ["Total paid", formatCurrency(detail.data.totalPaid)]].map(([k, v]) => <p key={k} className="leader"><span className="text-ink-soft">{k}</span><span className="font-semibold">{v}</span></p>)}
          </div>
        )}
      </Modal>
    </>
  );
}
