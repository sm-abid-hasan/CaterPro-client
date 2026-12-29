import { Suspense } from "react";
import PackagesBrowser from "@/components/packages/PackagesBrowser";
import PageHeader from "@/components/common/PageHeader";
import { CardGridSkeleton } from "@/components/common/Skeleton";

export default function ExplorePackagesPage() {
  return (
    <>
      <PageHeader title="Explore catering packages" subtitle="Open a package to see its full menu and send a booking request." />
      <Suspense fallback={<CardGridSkeleton count={6} />}>
        <PackagesBrowser />
      </Suspense>
    </>
  );
}
