"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { CheckCircle2, Hourglass, Receipt, Wallet, XCircle } from "lucide-react";
import { api, toQuery } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { formatCurrency, formatDate, formatDateTime } from "@/lib/utils";
import PageHeader from "@/components/common/PageHeader";
import StatCard from "@/components/common/StatCard";
import StatusBadge from "@/components/common/StatusBadge";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import Pagination from "@/components/common/Pagination";
import Modal from "@/components/common/Modal";
import TransactionDetails from "@/components/dashboard/TransactionDetails";
import { TableSkeleton } from "@/components/common/Skeleton";

export default function AdminTransactions() {
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [detail, setDetail] = useState(null);

  useEffect(() => { const t = setTimeout(() => { setDebounced(search); setPage(1); }, 400); return () => clearTimeout(t); }, [search]);
  const { data, loading, error, reload } = useApi(`/payments/admin${toQuery({ search: debounced, status, page, limit: 10 })}`);

  async function open(id) {
    try { setDetail(await api.get(`/payments/${id}`)); } catch (err) { toast.error(err.message); }
  }

  if (loading && !data) return <TableSkeleton />;
  if (error) return <ErrorState message={error} onRetry={reload} />;
  const s = data.summary;

  return (
    <>
      <PageHeader title="Transactions" subtitle="All payments made on the platform." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total platform revenue" value={formatCurrency(s.Paid.amount)} hint={`${s.Paid.count} successful`} icon={Wallet} tone="gold" />
        <StatCard label="Pending" value={s.Pending.count} hint={formatCurrency(s.Pending.amount)} icon={Hourglass} tone="sky" />
        <StatCard label="Failed" value={s.Failed.count} icon={XCircle} tone="red" />
        <StatCard label="Refunded" value={s.Refunded.count} hint={formatCurrency(s.Refunded.amount)} icon={CheckCircle2} />
      </div>

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-bold">Completed bookings with pending customer payment</h2>
        {data.awaitingPayment.length === 0 ? <EmptyState title="No unpaid completed bookings" /> : (
          <div className="table-wrap"><table className="table">
            <thead><tr><th>Booking</th><th>Customer</th><th>Caterer</th><th>Completed</th><th>Amount</th><th>Status</th></tr></thead>
            <tbody>{data.awaitingPayment.map((b) => <tr key={b._id}><td className="font-mono text-xs">{b.bookingCode}</td><td className="font-semibold">{b.customerName}</td><td>{b.snapshot.businessName}</td><td>{formatDate(b.completedAt)}</td><td className="font-semibold">{formatCurrency(b.totalAmount)}</td><td><StatusBadge status="Awaiting Payment" /></td></tr>)}</tbody>
          </table></div>
        )}
      </section>

      <section className="mt-8">
        <div className="card mb-4 grid gap-4 p-4 sm:grid-cols-[1fr_14rem]">
          <div><label className="label" htmlFor="ts">Search customer, transaction or booking</label><input id="ts" className="input" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
          <div><label className="label" htmlFor="tst">Status</label><select id="tst" className="input" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}><option value="">All</option>{["Paid", "Pending", "Failed", "Refunded"].map((x) => <option key={x}>{x}</option>)}</select></div>
        </div>
        {data.data.length === 0 ? <EmptyState icon={Receipt} title="No transactions found" /> : (<>
          <div className="table-wrap"><table className="table">
            <thead><tr><th>Transaction</th><th>Customer</th><th>Caterer</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th><th /></tr></thead>
            <tbody>{data.data.map((t) => (
              <tr key={t._id}>
                <td className="font-mono text-xs">{t.transactionId}</td><td className="font-semibold">{t.customerName}</td><td>{t.managerName}</td><td className="font-semibold">{formatCurrency(t.amount)}</td><td>{t.paymentMethod}</td><td><StatusBadge status={t.status} /></td><td className="whitespace-nowrap">{formatDateTime(t.paidAt || t.createdAt)}</td>
                <td><button className="btn-outline btn-sm" onClick={() => open(t._id)}>Details</button></td>
              </tr>
            ))}</tbody>
          </table></div>
          <Pagination page={data.pagination.page} totalPages={data.pagination.totalPages} onChange={setPage} />
        </>)}
      </section>

      <Modal open={Boolean(detail)} onClose={() => setDetail(null)} title="Transaction details">{detail && <TransactionDetails txn={detail} />}</Modal>
    </>
  );
}
