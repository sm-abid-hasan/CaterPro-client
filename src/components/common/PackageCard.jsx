import Link from "next/link";
import { Users, ArrowRight } from "lucide-react";
import SafeImage from "./SafeImage";
import { formatCurrency } from "@/lib/utils";

// Same size for every card: fixed image height + flex column.
export default function PackageCard({ pkg, href }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lift">
      <div className="relative h-48 overflow-hidden">
        <SafeImage src={pkg.image} alt={pkg.name} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold text-pine-800">{pkg.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-1 text-lg font-bold">{pkg.name}</h3>
        <p className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm text-ink-soft">{pkg.shortDescription}</p>

        <div className="mt-4 space-y-1.5 text-sm">
          <div className="leader">
            <span className="text-ink-soft">Per person</span>
            <span className="font-display text-base font-bold text-pine-800">{formatCurrency(pkg.pricePerPerson)}</span>
          </div>
          <div className="leader">
            <span className="flex items-center gap-1.5 text-ink-soft"><Users className="h-3.5 w-3.5" /> Minimum guests</span>
            <span className="font-semibold">{pkg.minGuests}</span>
          </div>
        </div>

        <Link href={href || `/packages/${pkg._id}`} className="btn-primary mt-5 w-full">
          View details <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
