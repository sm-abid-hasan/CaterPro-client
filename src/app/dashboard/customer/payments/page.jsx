"use client";
import { useState } from "react";
import { CreditCard } from "lucide-react";
import { toQuery } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import PageHeader from "@/components/common/PageHeader";
import StatusBadge from "@/components/common/StatusBadge";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import Pagination from "@/components/common/Pagination";
import { TableSkeleton } from "@/components/common/Skeleton";

export default function CustomerPayments() {
  const [page, setPage] = useState(1);
  const { data, loading, error, reload } = useApi(`/payments/my${toQuery({ page, limit: 10 })}`);

  return (
    <>
      <PageHeader title="Payment history" subtitle="Every payment attempt for your bookings." />
      {loading ? <TableSkeleton /> : error ? <ErrorState message={error} onRetry={reload} /> : data.data.length === 0 ? (
        <EmptyState icon={CreditCard} title="No payments yet" text="You will see payments here after you pay for a completed event." />
      ) : (
        <>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Transaction ID</th><th>Package</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th></tr></thead>
              <tbody>
                {data.data.map((t) => (
                  <tr key={t._id}>
                    <td className="font-mono text-xs">{t.transactionId}</td>
                    <td><p className="font-semibold">{t.packageName}</p><p className="font-mono text-xs text-ink-faint">{t.bookingCode}</p></td>
                    <td className="font-semibold">{formatCurrency(t.amount)}</td>
                    <td>{t.paymentMethod}</td>
                    <td><StatusBadge status={t.status} /></td>
                    <td className="whitespace-nowrap">{formatDateTime(t.paidAt || t.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={data.pagination.page} totalPages={data.pagination.totalPages} onChange={setPage} />
        </>
      )}
    </>
  );
}
