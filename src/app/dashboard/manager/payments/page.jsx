"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { Hourglass, Receipt, Wallet } from "lucide-react";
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

export default function ManagerPayments() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [detail, setDetail] = useState(null);
  const { data, loading, error, reload } = useApi(`/payments/manager${toQuery({ page, status, limit: 10 })}`);

  async function open(id) {
    try { setDetail(await api.get(`/payments/${id}`)); } catch (err) { toast.error(err.message); }
  }

  if (loading && !data) return <TableSkeleton />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  return (
    <>
      <PageHeader title="Payments & revenue" subtitle="Payments come directly from customers after each event." />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total revenue received" value={formatCurrency(data.summary.totalReceived)} icon={Wallet} tone="gold" />
        <StatCard label="Successful transactions" value={data.summary.successfulTransactions} icon={Receipt} />
        <StatCard label="Pending payments" value={formatCurrency(data.summary.pendingAmount)} hint={`${data.awaitingPayment.length} booking(s)`} icon={Hourglass} tone="red" />
      </div>

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-bold">Completed bookings awaiting customer payment</h2>
        {data.awaitingPayment.length === 0 ? <EmptyState title="No unpaid completed bookings" text="Great! Everything delivered has been paid." /> : (
          <div className="table-wrap"><table className="table">
            <thead><tr><th>Booking</th><th>Customer</th><th>Completed on</th><th>Amount</th><th>Status</th></tr></thead>
            <tbody>{data.awaitingPayment.map((b) => (
              <tr key={b._id}><td className="font-mono text-xs">{b.bookingCode}</td><td className="font-semibold">{b.customerName}</td><td>{formatDate(b.completedAt)}</td><td className="font-semibold">{formatCurrency(b.totalAmount)}</td><td><StatusBadge status="Awaiting Payment" /></td></tr>
            ))}</tbody>
          </table></div>
        )}
      </section>

      <section className="mt-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold">Transactions</h2>
          <select aria-label="Filter by status" className="input w-44" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            <option value="">All statuses</option>
            {["Paid", "Pending", "Failed", "Refunded"].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        {data.data.length === 0 ? <EmptyState icon={Receipt} title="No transactions yet" /> : (<>
          <div className="table-wrap"><table className="table">
            <thead><tr><th>Transaction</th><th>Customer</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th><th /></tr></thead>
            <tbody>{data.data.map((t) => (
              <tr key={t._id}>
                <td className="font-mono text-xs">{t.transactionId}</td><td className="font-semibold">{t.customerName}</td><td className="font-semibold">{formatCurrency(t.amount)}</td><td>{t.paymentMethod}</td><td><StatusBadge status={t.status} /></td><td className="whitespace-nowrap">{formatDateTime(t.paidAt || t.createdAt)}</td>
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
