import RoleGuard from "@/components/dashboard/RoleGuard";

export default function CustomerLayout({ children }) {
  return <RoleGuard role="customer">{children}</RoleGuard>;
}
