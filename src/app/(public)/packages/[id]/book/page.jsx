"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { ArrowLeft, Loader2, Send } from "lucide-react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { useSession } from "@/lib/auth-client";
import { EVENT_TYPES } from "@/lib/constants";
import { formatCurrency, todayPlusDays } from "@/lib/utils";
import PageLoader from "@/components/common/PageLoader";
import ErrorState from "@/components/common/ErrorState";
import SafeImage from "@/components/common/SafeImage";

// Defined outside the page component so inputs keep focus while typing.
function Field({ name, label, error, children }) {
  return (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      {children}
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

export default function BookPackagePage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const { data: pkg, loading, error, reload } = useApi(`/packages/${id}`);

  const [form, setForm] = useState({ eventType: "", eventDate: "", eventLocation: "", guestCount: "", contactPhone: "", specialInstructions: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  if (loading || isPending) return <PageLoader label="Preparing your booking form..." />;
  if (error) return <div className="container-page py-16"><ErrorState message={error} onRetry={reload} /></div>;

  if (session?.user && session.user.role !== "customer") {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="text-2xl font-bold">Only customers can book packages</h1>
        <p className="mt-2 text-ink-soft">Please use a customer account to submit a booking request.</p>
        <Link href="/dashboard" className="btn-primary mt-6">Go to dashboard</Link>
      </div>
    );
  }

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  const guests = Number(form.guestCount);
  const estimate = Number.isInteger(guests) && guests > 0 ? guests * pkg.pricePerPerson : 0;

  function validate() {
    const e = {};
    if (!form.eventType) e.eventType = "Please choose an event type.";
    if (!form.eventDate) e.eventDate = "Please choose the event date.";
    else if (form.eventDate < todayPlusDays(1)) e.eventDate = "The event date must be in the future.";
    if (form.eventLocation.trim().length < 5) e.eventLocation = "Please enter the full event location.";
    if (!Number.isInteger(guests) || guests < 1) e.guestCount = "Enter the number of guests.";
    else if (guests < pkg.minGuests) e.guestCount = `This package needs at least ${pkg.minGuests} guests.`;
    if (!/^[+\d][\d\s-]{6,19}$/.test(form.contactPhone.trim())) e.contactPhone = "Enter a valid phone number.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return toast.error("Please fix the highlighted fields.");
    setSubmitting(true);
    try {
      // We only send the package id and event details. The server calculates the price.
      const res = await api.post("/bookings", { packageId: pkg._id, ...form, guestCount: guests });
      toast.success("Booking request sent! The caterer will review it.");
      router.push(`/dashboard/customer/bookings/${res.booking._id}`);
    } catch (err) {
      toast.error(err.message);
      setSubmitting(false);
    }
  }



  return (
    <div className="container-page py-10">
      <Link href={`/packages/${pkg._id}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-pine-700 hover:underline">
        <ArrowLeft className="h-4 w-4" /> Back to package
      </Link>
      <h1 className="mt-4 text-3xl font-extrabold">Request your booking</h1>
      <p className="mt-1 text-ink-soft">No payment now. You pay the full amount only after the event is completed.</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <form onSubmit={handleSubmit} className="card space-y-5 p-6" noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field error={errors.eventType} name="eventType" label="Event type">
              <select id="eventType" className="input" value={form.eventType} onChange={update("eventType")}>
                <option value="">Choose...</option>
                {EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field error={errors.eventDate} name="eventDate" label="Event date">
              <input id="eventDate" type="date" min={todayPlusDays(1)} className="input" value={form.eventDate} onChange={update("eventDate")} />
            </Field>
          </div>
          <Field error={errors.eventLocation} name="eventLocation" label="Event location">
            <input id="eventLocation" className="input" placeholder="Venue name, area and city" value={form.eventLocation} onChange={update("eventLocation")} maxLength={200} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field error={errors.guestCount} name="guestCount" label={`Expected guests (minimum ${pkg.minGuests})`}>
              <input id="guestCount" type="number" min={pkg.minGuests} className="input" value={form.guestCount} onChange={update("guestCount")} />
            </Field>
            <Field error={errors.contactPhone} name="contactPhone" label="Contact phone">
              <input id="contactPhone" type="tel" className="input" placeholder="+8801XXXXXXXXX" value={form.contactPhone} onChange={update("contactPhone")} />
            </Field>
          </div>
          <Field error={errors.specialInstructions} name="specialInstructions" label="Special requirements (optional)">
            <textarea id="specialInstructions" rows={4} className="input" maxLength={1000} placeholder="Allergies, serving time, extra requests..." value={form.specialInstructions} onChange={update("specialInstructions")} />
          </Field>
          <button className="btn-primary w-full py-3" disabled={submitting}>
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {submitting ? "Sending request..." : "Send booking request"}
          </button>
        </form>

        <aside className="card h-fit overflow-hidden lg:sticky lg:top-24">
          <div className="h-40"><SafeImage src={pkg.image} alt={pkg.name} className="h-full w-full object-cover" /></div>
          <div className="p-5">
            <h2 className="text-lg font-bold">{pkg.name}</h2>
            <p className="text-sm text-ink-soft">{pkg.business.businessName}</p>
            <div className="mt-4 space-y-2 text-sm">
              <p className="leader"><span className="text-ink-soft">Price per person</span><span className="font-semibold">{formatCurrency(pkg.pricePerPerson)}</span></p>
              <p className="leader"><span className="text-ink-soft">Guests</span><span className="font-semibold">{estimate ? guests : "-"}</span></p>
              <p className="leader border-t-2 border-pine-800 pt-3"><span className="font-bold">Estimated total</span><span className="font-display text-lg font-extrabold text-pine-800">{estimate ? formatCurrency(estimate) : "-"}</span></p>
            </div>
            <p className="mt-3 text-xs text-ink-faint">The final amount is calculated again by our server from the package price.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
