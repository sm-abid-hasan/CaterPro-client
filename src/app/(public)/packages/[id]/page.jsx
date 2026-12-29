"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { CalendarCheck, MapPin, Phone, Star, Store, Users, ArrowLeft } from "lucide-react";
import { useApi } from "@/lib/useApi";
import { useSession } from "@/lib/auth-client";
import SafeImage from "@/components/common/SafeImage";
import PageLoader from "@/components/common/PageLoader";
import ErrorState from "@/components/common/ErrorState";
import { formatCurrency, formatDate } from "@/lib/utils";
import { MENU_CATEGORIES } from "@/lib/constants";

export default function PackageDetailsPage() {
  const { id } = useParams();
  const { data: pkg, loading, error, reload } = useApi(`/packages/${id}`);
  const { data: session } = useSession();
  const [activeImage, setActiveImage] = useState(0);

  if (loading) return <PageLoader label="Loading package..." />;
  if (error) {
    return (
      <div className="container-page py-16">
        <ErrorState message={error} onRetry={reload} />
        <div className="mt-6 text-center"><Link href="/packages" className="btn-outline"><ArrowLeft className="h-4 w-4" /> Back to packages</Link></div>
      </div>
    );
  }

  const images = [pkg.image, ...(pkg.gallery || [])].filter(Boolean);
  const role = session?.user?.role;
  const groups = MENU_CATEGORIES.map((cat) => ({ cat, items: pkg.menuItems.filter((m) => m.category === cat) })).filter((g) => g.items.length);

  return (
    <div className="container-page py-10">
      <Link href="/packages" className="inline-flex items-center gap-1.5 text-sm font-semibold text-pine-700 hover:underline">
        <ArrowLeft className="h-4 w-4" /> All packages
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="h-72 overflow-hidden rounded-xl border border-line sm:h-[420px]">
            <SafeImage src={images[activeImage]} alt={pkg.name} className="h-full w-full object-cover" />
          </div>
          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {images.map((img, i) => (
                <button key={i} onClick={() => setActiveImage(i)} className={`h-20 overflow-hidden rounded-lg border-2 ${i === activeImage ? "border-pine-600" : "border-transparent"}`} aria-label={`Show image ${i + 1}`}>
                  <SafeImage src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <aside className="card h-fit p-6 lg:sticky lg:top-24">
          <span className="badge bg-pine-100 text-pine-700">{pkg.category}</span>
          <h1 className="mt-3 text-3xl font-extrabold">{pkg.name}</h1>
          {pkg.rating.count > 0 && (
            <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-soft">
              <Star className="h-4 w-4 fill-turmeric-400 text-turmeric-400" />
              <strong className="text-ink">{pkg.rating.average}</strong> ({pkg.rating.count} review{pkg.rating.count === 1 ? "" : "s"})
            </p>
          )}
          <div className="mt-5 space-y-2.5">
            <p className="leader"><span className="text-ink-soft">Price per person</span><span className="font-display text-xl font-extrabold text-pine-800">{formatCurrency(pkg.pricePerPerson)}</span></p>
            <p className="leader"><span className="flex items-center gap-1.5 text-ink-soft"><Users className="h-4 w-4" /> Minimum guests</span><span className="font-semibold">{pkg.minGuests}</span></p>
            <p className="leader"><span className="text-ink-soft">Menu items</span><span className="font-semibold">{pkg.menuItems.length}</span></p>
          </div>
          <p className="mt-4 rounded-lg bg-turmeric-50 p-3 text-xs text-turmeric-600">
            Total = price per person x guests. You pay only after the event is completed.
          </p>

          {!session?.user || role === "customer" ? (
            <Link href={`/packages/${pkg._id}/book`} className="btn-accent mt-5 w-full py-3 text-base">
              <CalendarCheck className="h-5 w-5" /> Book This Package
            </Link>
          ) : (
            <p className="mt-5 rounded-lg bg-paper p-3 text-sm text-ink-soft">Only customer accounts can book packages.</p>
          )}
        </aside>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">About this package</h2>
        <p className="mt-3 max-w-3xl whitespace-pre-line leading-relaxed text-ink-soft">{pkg.description}</p>
        {pkg.additionalInfo && (
          <div className="mt-5 max-w-3xl rounded-xl border border-line bg-white p-5">
            <h3 className="text-base font-bold">Additional information</h3>
            <p className="mt-1.5 whitespace-pre-line text-sm text-ink-soft">{pkg.additionalInfo}</p>
          </div>
        )}
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">What is included on the menu</h2>
        <p className="mt-1 text-sm text-ink-soft">Every dish below is part of the fixed package price.</p>
        <div className="mt-6 space-y-8">
          {groups.map((group) => (
            <div key={group.cat}>
              <h3 className="mb-3 border-b border-line pb-2 text-lg font-bold text-pine-700">{group.cat}</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {group.items.map((item) => (
                  <article key={item.id} className="card flex h-full flex-col overflow-hidden">
                    <div className="h-32 bg-pine-50">
                      <SafeImage src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex-1 p-4">
                      <h4 className="font-bold">{item.name}</h4>
                      <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm text-ink-soft">{item.description || "Freshly prepared by the catering team."}</p>
                      <span className="badge mt-3 bg-pine-50 text-pine-700">{item.category}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="flex items-center gap-2 text-xl font-bold"><Store className="h-5 w-5 text-pine-600" /> Your caterer</h2>
          <div className="mt-4 flex gap-4">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-pine-50">
              <SafeImage src={pkg.business.image} alt="" className="h-full w-full object-cover" />
            </div>
            <div>
              <p className="text-lg font-bold">{pkg.business.businessName}</p>
              {pkg.business.description && <p className="mt-1 text-sm text-ink-soft">{pkg.business.description}</p>}
            </div>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-ink-soft">
            {pkg.business.address && <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-pine-500" /> {pkg.business.address}</li>}
            {pkg.business.phone && <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-pine-500" /> {pkg.business.phone}</li>}
          </ul>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-bold">Customer reviews</h2>
          {pkg.reviews.length === 0 ? (
            <p className="mt-3 text-sm text-ink-soft">No reviews yet. Be the first to review after your event.</p>
          ) : (
            <ul className="mt-4 space-y-4">
              {pkg.reviews.slice(0, 4).map((r) => (
                <li key={r._id} className="border-b border-line pb-3 last:border-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{r.customerName}</p>
                    <span className="flex items-center gap-1 text-sm"><Star className="h-4 w-4 fill-turmeric-400 text-turmeric-400" /> {r.rating}</span>
                  </div>
                  <p className="mt-1 text-sm text-ink-soft">{r.comment}</p>
                  <p className="mt-1 text-xs text-ink-faint">{formatDate(r.createdAt)}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
