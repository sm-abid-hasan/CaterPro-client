"use client";
import { useParams } from "next/navigation";
import PackageForm from "@/components/forms/PackageForm";
import PageHeader from "@/components/common/PageHeader";

export default function AdminEditPackage() {
  const { id } = useParams();
  return (
    <>
      <PageHeader title="Edit package (admin)" subtitle="Correct misleading information if needed." />
      <PackageForm packageId={id} backHref="/dashboard/admin/packages" />
    </>
  );
}
