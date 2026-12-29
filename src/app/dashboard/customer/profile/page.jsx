import ProfileForm from "@/components/forms/ProfileForm";
import PageHeader from "@/components/common/PageHeader";

export default function CustomerProfile() {
  return (
    <>
      <PageHeader title="My profile" subtitle="Update your personal details and password." />
      <ProfileForm />
    </>
  );
}
