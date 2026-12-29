"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { api } from "@/lib/api";
import PageLoader from "@/components/common/PageLoader";

// Stripe sends the customer back here. We ask OUR server to verify the payment with Stripe.
function PaymentResult() {
  const sessionId = useSearchParams().get("session_id");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (!sessionId) return setError("Payment session not found.");

    async function verify(attempt = 0) {
      try {
        const res = await api.post("/payments/verify", { sessionId });
        if (res.status === "Pending" && attempt < 4) return setTimeout(() => verify(attempt + 1), 2000);
        setResult(res);
      } catch (err) {
        setError(err.message);
      }
    }
    verify();
  }, [sessionId]);

  if (!result && !error) return <PageLoader label="Verifying your payment. Please do not close this page..." />;

  const paid = result?.status === "Paid";
  const Icon = paid ? CheckCircle2 : result?.status === "Pending" ? Clock : XCircle;
  const color = paid ? "text-emerald-600" : result?.status === "Pending" ? "text-turmeric-500" : "text-chili-500";

  return (
    <div className="card mx-auto mt-10 max-w-lg px-6 py-12 text-center">
      <Icon className={`mx-auto h-16 w-16 ${color}`} />
      <h1 className="mt-4 text-2xl font-bold">{error ? "We could not verify your payment" : paid ? "Payment successful" : result.status === "Pending" ? "Payment is still processing" : "Payment failed"}</h1>
      <p className="mt-2 text-ink-soft">{error || (paid ? `Thank you! Transaction ${result.transactionId} is confirmed.` : result.status === "Pending" ? "Please check your booking again in a minute." : "No money was taken for this attempt. You can try again from your booking.")}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {result?.bookingId && <Link href={`/dashboard/customer/bookings/${result.bookingId}`} className="btn-primary">View booking</Link>}
        <Link href="/dashboard/customer/payments" className="btn-outline">Payment history</Link>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return <Suspense fallback={<PageLoader />}><PaymentResult /></Suspense>;
}
