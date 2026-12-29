"use client";
import { useParams } from "next/navigation";
import PackageForm from "@/components/forms/PackageForm";
import PageHeader from "@/components/common/PageHeader";

export default function EditPackagePage() {
  const { id } = useParams();
  return (
    <>
      <PageHeader title="Edit package" subtitle="Update pricing, images and menu items. Existing bookings keep their original price." />
      <PackageForm packageId={id} backHref="/dashboard/manager/packages" />
    </>
  );
}
