import StatusBadge from "@/components/common/StatusBadge";
import { formatCurrency, formatDateTime } from "@/lib/utils";

export default function TransactionDetails({ txn }) {
  const rows = [
    ["Transaction ID", txn.transactionId],
    ["Booking", txn.bookingCode],
    ["Package", txn.packageName],
    ["Customer", `${txn.customerName} (${txn.customerEmail})`],
    ["Catering manager", txn.managerName],
    ["Amount", formatCurrency(txn.amount)],
    ["Currency", txn.currency],
    ["Method", txn.paymentMethod],
    ["Created", formatDateTime(txn.createdAt)],
    ["Paid at", txn.paidAt ? formatDateTime(txn.paidAt) : "-"],
  ];
  return (
    <div className="space-y-3 text-sm">
      <div className="flex items-center justify-between"><span className="text-ink-soft">Status</span><StatusBadge status={txn.status} /></div>
      {rows.map(([k, v]) => <p key={k} className="leader"><span className="text-ink-soft">{k}</span><span className="break-all text-right font-semibold">{v}</span></p>)}
      {txn.note && <p className="rounded-lg bg-chili-50 p-3 text-chili-700">{txn.note}</p>}
    </div>
  );
}
