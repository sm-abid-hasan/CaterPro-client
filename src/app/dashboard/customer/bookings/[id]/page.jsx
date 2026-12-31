// "use client";
// import { Suspense, useEffect, useState } from "react";
// import Link from "next/link";
// import { useParams, useSearchParams } from "next/navigation";
// import toast from "react-hot-toast";
// import { ArrowLeft, CreditCard, Flag, Star } from "lucide-react";
// import { api } from "@/lib/api";
// import { useApi } from "@/lib/useApi";
// import BookingDetails from "@/components/dashboard/BookingDetails";
// import PageLoader from "@/components/common/PageLoader";
// import ErrorState from "@/components/common/ErrorState";
// import ConfirmDialog from "@/components/common/ConfirmDialog";
// import Modal from "@/components/common/Modal";
// import StatusBadge from "@/components/common/StatusBadge";
// import { formatCurrency, formatDateTime } from "@/lib/utils";

// function BookingPage() {
//   const { id } = useParams();
//   const params = useSearchParams();
//   const { data: booking, loading, error, reload } = useApi(`/bookings/${id}`);
//   const [cancelOpen, setCancelOpen] = useState(false);
//   const [busy, setBusy] = useState(false);
//   const [reportOpen, setReportOpen] = useState(false);
//   const [reason, setReason] = useState("");
//   const [review, setReview] = useState({ rating: 5, comment: "" });

//   useEffect(() => {
//     if (params.get("payment") === "cancelled") toast("Payment was cancelled. You can try again anytime.");
//   }, [params]);

//   if (loading) return <PageLoader label="Loading booking..." />;
//   if (error) return <ErrorState message={error} onRetry={reload} />;

//   const canPay = booking.status === "Completed" && booking.paymentStatus !== "Paid";

//   async function run(action, success) {
//     setBusy(true);
//     try {
//       await action();
//       toast.success(success);
//       reload();
//       return true;
//     } catch (err) {
//       toast.error(err.message);
//       return false;
//     } finally {
//       setBusy(false);
//     }
//   }

//   async function pay() {
//     setBusy(true);
//     try {
//       const res = await api.post("/payments/checkout", { bookingId: booking._id });
//       window.location.href = res.url;
//     } catch (err) {
//       toast.error(err.message);
//       setBusy(false);
//     }
//   }

//   return (
//     <>
//       <Link href="/dashboard/customer/bookings" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-pine-700 hover:underline"><ArrowLeft className="h-4 w-4" /> My bookings</Link>

//       <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
//         <div className="card p-5 sm:p-6"><BookingDetails booking={booking} /></div>

//         <div className="space-y-6">
//           <section className="card p-5">
//             <h2 className="text-base font-bold">Actions</h2>
//             <div className="mt-4 space-y-3">
//               {canPay ? (
//                 <>
//                   <p className="rounded-lg bg-turmeric-50 p-3 text-sm text-turmeric-600">Your event is complete. Pay the full amount of <strong>{formatCurrency(booking.totalAmount)}</strong> to finish this booking.</p>
//                   <button className="btn-accent w-full py-3" onClick={pay} disabled={busy}><CreditCard className="h-4 w-4" /> {busy ? "Redirecting to payment..." : "Pay full amount"}</button>
//                 </>
//               ) : booking.paymentStatus === "Paid" ? (
//                 <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">Payment received. Thank you!</p>
//               ) : (
//                 <p className="text-sm text-ink-soft">Payment becomes available after the caterer marks the event as Completed.</p>
//               )}
//               {booking.status === "Pending" && <button className="btn-danger w-full" onClick={() => setCancelOpen(true)}>Cancel request</button>}
//               {!["Cancelled", "Rejected"].includes(booking.status) && <button className="btn-outline w-full" onClick={() => setReportOpen(true)}><Flag className="h-4 w-4" /> Report an issue</button>}
//             </div>
//           </section>

//           {booking.transactions.length > 0 && (
//             <section className="card p-5">
//               <h2 className="text-base font-bold">Payment information</h2>
//               <ul className="mt-3 space-y-3 text-sm">
//                 {booking.transactions.map((t) => (
//                   <li key={t._id} className="rounded-lg border border-line p-3">
//                     <div className="flex items-center justify-between"><span className="font-mono text-xs">{t.transactionId}</span><StatusBadge status={t.status} /></div>
//                     <p className="mt-1 font-semibold">{formatCurrency(t.amount)}</p>
//                     <p className="text-xs text-ink-faint">{formatDateTime(t.paidAt || t.createdAt)}</p>
//                     {t.note && <p className="mt-1 text-xs text-chili-600">{t.note}</p>}
//                   </li>
//                 ))}
//               </ul>
//             </section>
//           )}

//           {booking.status === "Completed" && (
//             <section className="card p-5">
//               <h2 className="text-base font-bold">Your review</h2>
//               {booking.review ? (
//                 <div className="mt-3 text-sm">
//                   <p className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className={`h-4 w-4 ${i < booking.review.rating ? "fill-turmeric-400 text-turmeric-400" : "text-pine-200"}`} />)}</p>
//                   <p className="mt-2 text-ink-soft">{booking.review.comment}</p>
//                 </div>
//               ) : (
//                 <form className="mt-3 space-y-3" onSubmit={(e) => { e.preventDefault(); run(() => api.post("/reviews", { bookingId: booking._id, ...review }), "Thank you for your review!"); }}>
//                   <div>
//                     <label className="label" htmlFor="rating">Rating</label>
//                     <select id="rating" className="input" value={review.rating} onChange={(e) => setReview({ ...review, rating: Number(e.target.value) })}>
//                       {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} star{n > 1 ? "s" : ""}</option>)}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="label" htmlFor="comment">Comment</label>
//                     <textarea id="comment" rows={3} className="input" maxLength={600} value={review.comment} onChange={(e) => setReview({ ...review, comment: e.target.value })} placeholder="How was the food and service?" />
//                   </div>
//                   <button className="btn-primary w-full" disabled={busy}>Submit review</button>
//                 </form>
//               )}
//             </section>
//           )}
//         </div>
//       </div>

//       <ConfirmDialog open={cancelOpen} danger loading={busy} title="Cancel this booking request?" message="The caterer will be notified. This cannot be undone." confirmText="Yes, cancel request" onConfirm={async () => { if (await run(() => api.patch(`/bookings/${booking._id}/cancel`), "Booking request cancelled.")) setCancelOpen(false); }} onCancel={() => setCancelOpen(false)} />

//       <Modal open={reportOpen} onClose={() => setReportOpen(false)} title="Report an issue">
//         <form onSubmit={async (e) => { e.preventDefault(); if (await run(() => api.post(`/bookings/${booking._id}/report`, { reason }), "Issue reported.")) { setReportOpen(false); setReason(""); } }} className="space-y-4">
//           <div>
//             <label className="label" htmlFor="reason">What went wrong?</label>
//             <textarea id="reason" rows={4} className="input" minLength={10} maxLength={500} value={reason} onChange={(e) => setReason(e.target.value)} required />
//           </div>
//           <div className="flex justify-end gap-3"><button type="button" className="btn-outline" onClick={() => setReportOpen(false)}>Close</button><button className="btn-primary" disabled={busy}>Send report</button></div>
//         </form>
//       </Modal>
//     </>
//   );
// }

// export default function CustomerBookingDetailsPage() {
//   return <Suspense fallback={<PageLoader />}><BookingPage /></Suspense>;
// }

// Test one
"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { ArrowLeft, CreditCard, Flag, Star } from "lucide-react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import BookingDetails from "@/components/dashboard/BookingDetails";
import PageLoader from "@/components/common/PageLoader";
import ErrorState from "@/components/common/ErrorState";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import Modal from "@/components/common/Modal";
import StatusBadge from "@/components/common/StatusBadge";
import { formatCurrency, formatDateTime } from "@/lib/utils";

function BookingPage() {
  const { id } = useParams();
  const router = useRouter();
  const params = useSearchParams();
  const paymentState = params.get("payment");

  const { data: booking, loading, error, reload } = useApi(`/bookings/${id}`);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [review, setReview] = useState({ rating: 5, comment: "" });

  useEffect(() => {
    if (!paymentState) return;

    if (paymentState === "success") {
      toast.success("Payment completed! Thank you.");
      reload();
    } else if (paymentState === "failed") {
      toast.error("Payment verification failed. Please try again.");
      reload();
    } else if (paymentState === "cancelled") {
      toast("Payment was cancelled. You can try again anytime.");
    }

    router.replace(`/dashboard/customer/bookings/${id}`, { scroll: false });
  }, [paymentState, id, router, reload]);

  if (loading) return <PageLoader label="Loading booking..." />;
  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!booking)
    return <ErrorState message="Booking not found." onRetry={reload} />;

  const canPay =
    booking.status === "Completed" && booking.paymentStatus !== "Paid";
  const transactions = Array.isArray(booking.transactions)
    ? booking.transactions
    : [];

  async function run(action, success) {
    setBusy(true);
    try {
      await action();
      toast.success(success);
      await reload();
      return true;
    } catch (err) {
      toast.error(err?.message || "Something went wrong.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function pay() {
    setBusy(true);
    try {
      const res = await api.post("/payments/checkout", {
        bookingId: booking._id,
      });
      if (!res?.url) {
        throw new Error("Payment gateway URL was not received.");
      }
      window.location.href = res.url;
    } catch (err) {
      toast.error(err?.message || "Could not start payment.");
      setBusy(false);
    }
  }

  return (
    <>
      <Link
        href="/dashboard/customer/bookings"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-pine-700 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> My bookings
      </Link>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="card p-5 sm:p-6">
          <BookingDetails booking={booking} />
        </div>

        <div className="space-y-6">
          <section className="card p-5">
            <h2 className="text-base font-bold">Actions</h2>
            <div className="mt-4 space-y-3">
              {canPay ? (
                <>
                  <p className="rounded-lg bg-turmeric-50 p-3 text-sm text-turmeric-600">
                    Your event is complete. Pay the full amount of{" "}
                    <strong>{formatCurrency(booking.totalAmount)}</strong> to
                    finish this booking.
                  </p>
                  <button
                    type="button"
                    className="btn-accent w-full py-3"
                    onClick={pay}
                    disabled={busy}
                  >
                    <CreditCard className="h-4 w-4" />{" "}
                    {busy ? "Redirecting to payment..." : "Pay full amount"}
                  </button>
                </>
              ) : booking.paymentStatus === "Paid" ? (
                <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">
                  Payment received. Thank you!
                </p>
              ) : (
                <p className="text-sm text-ink-soft">
                  Payment becomes available after the caterer marks the event as
                  Completed.
                </p>
              )}
              {booking.status === "Pending" && (
                <button
                  type="button"
                  className="btn-danger w-full"
                  onClick={() => setCancelOpen(true)}
                  disabled={busy}
                >
                  Cancel request
                </button>
              )}
              {!["Cancelled", "Rejected"].includes(booking.status) && (
                <button
                  type="button"
                  className="btn-outline w-full"
                  onClick={() => setReportOpen(true)}
                  disabled={busy}
                >
                  <Flag className="h-4 w-4" /> Report an issue
                </button>
              )}
            </div>
          </section>

          {transactions.length > 0 && (
            <section className="card p-5">
              <h2 className="text-base font-bold">Payment information</h2>
              <ul className="mt-3 space-y-3 text-sm">
                {transactions.map((t) => (
                  <li key={t._id} className="rounded-lg border border-line p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs">
                        {t.transactionId}
                      </span>
                      <StatusBadge status={t.status} />
                    </div>
                    <p className="mt-1 font-semibold">
                      {formatCurrency(t.amount)}
                    </p>
                    <p className="text-xs text-ink-faint">
                      {formatDateTime(t.paidAt || t.createdAt)}
                    </p>
                    {t.note && (
                      <p className="mt-1 text-xs text-chili-600">{t.note}</p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {booking.status === "Completed" && (
            <section className="card p-5">
              <h2 className="text-base font-bold">Your review</h2>
              {booking.review ? (
                <div className="mt-3 text-sm">
                  <p className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < booking.review.rating
                            ? "fill-turmeric-400 text-turmeric-400"
                            : "text-pine-200"
                        }`}
                      />
                    ))}
                  </p>
                  <p className="mt-2 text-ink-soft">{booking.review.comment}</p>
                </div>
              ) : (
                <form
                  className="mt-3 space-y-3"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const ok = await run(
                      () =>
                        api.post("/reviews", {
                          bookingId: booking._id,
                          rating: review.rating,
                          comment: review.comment.trim(),
                        }),
                      "Thank you for your review!",
                    );
                    if (ok) setReview({ rating: 5, comment: "" });
                  }}
                >
                  <div>
                    <label className="label" htmlFor="rating">
                      Rating
                    </label>
                    <select
                      id="rating"
                      className="input"
                      value={review.rating}
                      onChange={(e) =>
                        setReview((prev) => ({
                          ...prev,
                          rating: Number(e.target.value),
                        }))
                      }
                    >
                      {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>
                          {n} star{n > 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="label" htmlFor="comment">
                      Comment
                    </label>
                    <textarea
                      id="comment"
                      rows={3}
                      className="input"
                      maxLength={600}
                      value={review.comment}
                      onChange={(e) =>
                        setReview((prev) => ({
                          ...prev,
                          comment: e.target.value,
                        }))
                      }
                      placeholder="How was the food and service?"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-primary w-full"
                    disabled={busy}
                  >
                    Submit review
                  </button>
                </form>
              )}
            </section>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={cancelOpen}
        danger
        loading={busy}
        title="Cancel this booking request?"
        message="The caterer will be notified. This cannot be undone."
        confirmText="Yes, cancel request"
        onConfirm={async () => {
          if (
            await run(
              () => api.patch(`/bookings/${booking._id}/cancel`),
              "Booking request cancelled.",
            )
          ) {
            setCancelOpen(false);
          }
        }}
        onCancel={() => setCancelOpen(false)}
      />

      <Modal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        title="Report an issue"
      >
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (
              await run(
                () =>
                  api.post(`/bookings/${booking._id}/report`, {
                    reason: reason.trim(),
                  }),
                "Issue reported.",
              )
            ) {
              setReportOpen(false);
              setReason("");
            }
          }}
          className="space-y-4"
        >
          <div>
            <label className="label" htmlFor="reason">
              What went wrong?
            </label>
            <textarea
              id="reason"
              rows={4}
              className="input"
              minLength={10}
              maxLength={500}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
            />
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              className="btn-outline"
              onClick={() => setReportOpen(false)}
            >
              Close
            </button>
            <button type="submit" className="btn-primary" disabled={busy}>
              Send report
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}

export default function CustomerBookingDetailsPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <BookingPage />
    </Suspense>
  );
}