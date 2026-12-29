"use client";
import Link from "next/link";
import { ArrowRight, UtensilsCrossed } from "lucide-react";
import { useApi } from "@/lib/useApi";
import PackageCard from "@/components/common/PackageCard";
import { CardGridSkeleton } from "@/components/common/Skeleton";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";

export default function FeaturedPackages() {
  const { data, loading, error, reload } = useApi("/packages/featured?limit=6");

  return (
    <section className="section bg-white">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="section-title">Featured catering packages</h2>
            <p className="section-sub">Fixed prices, full menus and trusted caterers. Pick one and send your booking request.</p>
          </div>
          <Link href="/packages" className="btn-outline">View all packages <ArrowRight className="h-4 w-4" /></Link>
        </div>

        <div className="mt-10">
          {loading ? (
            <CardGridSkeleton count={3} />
          ) : error ? (
            <ErrorState message={error} onRetry={reload} />
          ) : data?.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.map((pkg) => <PackageCard key={pkg._id} pkg={pkg} />)}
            </div>
          ) : (
            <EmptyState icon={UtensilsCrossed} title="No packages published yet" text="Our catering partners are adding their menus. Please check back soon." />
          )}
        </div>
      </div>
    </section>
  );
}
