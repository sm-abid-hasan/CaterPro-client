const styles = {
  Pending: "bg-turmeric-100 text-turmeric-600",
  Confirmed: "bg-pine-100 text-pine-700",
  Preparation: "bg-sky-100 text-sky-800",
  "In Progress": "bg-indigo-100 text-indigo-800",
  Completed: "bg-emerald-100 text-emerald-800",
  Rejected: "bg-chili-100 text-chili-700",
  Cancelled: "bg-gray-200 text-gray-700",
  Paid: "bg-emerald-100 text-emerald-800",
  Failed: "bg-chili-100 text-chili-700",
  Refunded: "bg-purple-100 text-purple-800",
  "Awaiting Payment": "bg-turmeric-200 text-turmeric-600",
  Active: "bg-emerald-100 text-emerald-800",
  Inactive: "bg-gray-200 text-gray-700",
  Visible: "bg-emerald-100 text-emerald-800",
  Hidden: "bg-gray-200 text-gray-700",
  Available: "bg-emerald-100 text-emerald-800",
  Unavailable: "bg-chili-100 text-chili-700",
  admin: "bg-purple-100 text-purple-800",
  manager: "bg-pine-100 text-pine-700",
  customer: "bg-sky-100 text-sky-800",
};

export default function StatusBadge({ status, label }) {
  return <span className={`badge ${styles[status] || "bg-gray-100 text-gray-700"}`}>{label || status}</span>;
}

// Payment label for tables: unpaid + completed booking => "Awaiting Payment"
export function PaymentBadge({ booking }) {
  if (booking.paymentStatus === "Paid") return <StatusBadge status="Paid" />;
  if (booking.status === "Completed") return <StatusBadge status="Awaiting Payment" />;
  if (booking.paymentStatus === "Refunded") return <StatusBadge status="Refunded" />;
  return <span className="text-xs text-ink-faint">Not due yet</span>;
}
