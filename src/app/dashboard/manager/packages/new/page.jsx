import PackageForm from "@/components/forms/PackageForm";
import PageHeader from "@/components/common/PageHeader";

export default function NewPackagePage() {
  return (
    <>
      <PageHeader title="Create a catering package" subtitle="Add package details and the menu items that are included in the price." />
      <PackageForm backHref="/dashboard/manager/packages" />
    </>
  );
}
