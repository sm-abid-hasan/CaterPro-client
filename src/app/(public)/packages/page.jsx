import { Suspense } from "react";
import PackagesBrowser from "@/components/packages/PackagesBrowser";
import { CardGridSkeleton } from "@/components/common/Skeleton";

export const metadata = { title: "Catering Services" };

export default function PackagesPage() {
  return (
    <>
      <section className="bg-pine-900 py-12 text-white">
        <div className="container-page">
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">Catering services</h1>
          <p className="mt-2 max-w-2xl text-pine-100">Compare fixed-price packages from our catering partners. Every menu item is listed before you book.</p>
        </div>
      </section>
      <div className="container-page py-10">
        <Suspense fallback={<CardGridSkeleton count={6} />}>
          <PackagesBrowser />
        </Suspense>
      </div>
    </>
  );
}
