"use client";
import Link from "next/link";
import { useApi } from "@/lib/useApi";
import SafeImage from "@/components/common/SafeImage";
import { Skeleton } from "@/components/common/Skeleton";

export default function Categories() {
  const { data, loading } = useApi("/categories");

  return (
    <section className="section bg-white">
      <div className="container-page">
        <h2 className="section-title">Popular catering categories</h2>
        <p className="section-sub">Whatever you are celebrating, start with the kind of event.</p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-56" />)
            : (data || []).map((cat) => (
                <Link key={cat._id} href={`/packages?category=${encodeURIComponent(cat.name)}`} className="group relative block h-56 overflow-hidden rounded-xl shadow-card">
                  <SafeImage src={cat.image} alt={cat.name} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-pine-900/90 via-pine-900/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-xl font-bold text-white">{cat.name}</h3>
                    <p className="mt-1 line-clamp-1 text-sm text-pine-100">{cat.description}</p>
                    <p className="mt-2 text-xs font-semibold text-turmeric-300">{cat.packageCount} package{cat.packageCount === 1 ? "" : "s"}</p>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
}
