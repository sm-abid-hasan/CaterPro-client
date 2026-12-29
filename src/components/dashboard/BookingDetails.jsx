import { CalendarDays, CheckCircle2, Circle, MapPin, Phone, Users, XCircle } from "lucide-react";
import StatusBadge, { PaymentBadge } from "@/components/common/StatusBadge";
import SafeImage from "@/components/common/SafeImage";
import { EVENT_FLOW, MENU_CATEGORIES } from "@/lib/constants";
import { formatCurrency, formatDate, formatDateTime } from "@/lib/utils";

// Progress bar: Confirmed -> Preparation -> In Progress -> Completed
export function ProgressTracker({ status }) {
  if (["Pending", "Rejected", "Cancelled"].includes(status)) {
    const text = { Pending: "Waiting for the caterer to accept your request.", Rejected: "The caterer could not accept this request.", Cancelled: "This booking was cancelled." }[status];
    return (
      <div className="flex items-center gap-3 rounded-lg bg-paper p-4 text-sm">
        {status === "Pending" ? <Circle className="h-5 w-5 text-turmeric-500" /> : <XCircle className="h-5 w-5 text-chili-500" />}
        <span className="text-ink-soft">{text}</span>
      </div>
    );
  }
  const current = EVENT_FLOW.indexOf(status);
  return (
    <ol className="grid grid-cols-4 gap-2">
      {EVENT_FLOW.map((step, i) => {
        const done = i <= current;
        return (
          <li key={step} className="text-center">
            <div className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full ${done ? "bg-pine-700 text-white" : "bg-pine-50 text-pine-300"}`}>
              {done ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
            </div>
            <p className={`mt-2 text-xs font-semibold ${done ? "text-pine-800" : "text-ink-faint"}`}>{step}</p>
          </li>
        );
      })}
    </ol>
  );
}

// Used by the customer page, manager modal and admin modal.
export default function BookingDetails({ booking, showCustomer = false }) {
  const snap = booking.snapshot;
  const groups = MENU_CATEGORIES.map((cat) => ({ cat, items: (snap.menuItems || []).filter((m) => m.category === cat) })).filter((g) => g.items.length);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-sm font-semibold text-pine-800">{booking.bookingCode}</span>
        <StatusBadge status={booking.status} />
        <PaymentBadge booking={booking} />
        {booking.flagged && <StatusBadge status="Failed" label="Flagged" />}
      </div>

      <ProgressTracker status={booking.status} />

      <div className="flex gap-4">
        <div className="h-24 w-32 shrink-0 overflow-hidden rounded-lg"><SafeImage src={snap.packageImage} alt="" className="h-full w-full object-cover" /></div>
        <div className="min-w-0">
          <h3 className="text-lg font-bold">{snap.packageName}</h3>
          <p className="text-sm text-ink-soft">{snap.businessName} &middot; {snap.category}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2.5 rounded-xl border border-line p-4 text-sm">
          <p className="flex gap-2"><CalendarDays className="h-4 w-4 shrink-0 text-pine-500" /> <span><strong>{booking.eventType}</strong> on {formatDate(booking.eventDate)}</span></p>
          <p className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-pine-500" /> {booking.eventLocation}</p>
          <p className="flex gap-2"><Users className="h-4 w-4 shrink-0 text-pine-500" /> {booking.guestCount} guests</p>
          <p className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-pine-500" /> {booking.customerPhone}</p>
          {showCustomer && <p className="border-t border-line pt-2.5 text-ink-soft">Customer: <strong className="text-ink">{booking.customerName}</strong> ({booking.customerEmail})</p>}
        </div>
        <div className="space-y-2 rounded-xl border border-line p-4 text-sm">
          <p className="leader"><span className="text-ink-soft">Price per person</span><span className="font-semibold">{formatCurrency(snap.pricePerPerson)}</span></p>
          <p className="leader"><span className="text-ink-soft">Guests</span><span className="font-semibold">{booking.guestCount}</span></p>
          <p className="leader border-t-2 border-pine-800 pt-2"><span className="font-bold">Total amount</span><span className="font-display text-lg font-extrabold text-pine-800">{formatCurrency(booking.totalAmount)}</span></p>
          {booking.paidAt && <p className="text-xs text-ink-faint">Paid on {formatDateTime(booking.paidAt)}</p>}
          {booking.transactionId && <p className="font-mono text-xs text-ink-faint">Txn: {booking.transactionId}</p>}
        </div>
      </div>

      {booking.specialInstructions && (
        <div className="rounded-xl border border-line p-4">
          <h4 className="text-sm font-bold">Special instructions</h4>
          <p className="mt-1 whitespace-pre-line text-sm text-ink-soft">{booking.specialInstructions}</p>
        </div>
      )}

      {(booking.reported || booking.flagged) && (
        <div className="rounded-xl border border-chili-100 bg-chili-50 p-4 text-sm">
          {booking.reported && <p><strong>Customer reported:</strong> {booking.reported.reason}</p>}
          {booking.flagged && <p className="mt-1"><strong>Admin flag:</strong> {booking.flagged.note}</p>}
        </div>
      )}

      <div>
        <h4 className="mb-3 text-base font-bold">Included menu items</h4>
        <div className="space-y-4">
          {groups.map((g) => (
            <div key={g.cat}>
              <p className="mb-1.5 text-sm font-semibold text-pine-700">{g.cat}</p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {g.items.map((item) => (
                  <li key={item.id} className="flex items-center gap-3 rounded-lg border border-line p-2.5">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md bg-pine-50"><SafeImage src={item.image} alt="" className="h-full w-full object-cover" /></div>
                    <div className="min-w-0"><p className="truncate text-sm font-semibold">{item.name}</p>{item.description && <p className="truncate text-xs text-ink-soft">{item.description}</p>}</div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-base font-bold">Booking history</h4>
        <ul className="space-y-3 border-l-2 border-pine-100 pl-4">
          {[...(booking.timeline || [])].reverse().map((t, i) => (
            <li key={i} className="relative text-sm">
              <span className="absolute -left-[22px] top-1.5 h-2.5 w-2.5 rounded-full bg-pine-500" />
              <p className="font-semibold">{t.status}</p>
              <p className="text-xs text-ink-soft">{t.note}</p>
              <p className="text-xs text-ink-faint">{formatDateTime(t.at)}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
