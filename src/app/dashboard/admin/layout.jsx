import RoleGuard from "@/components/dashboard/RoleGuard";

export default function AdminLayout({ children }) {
  return <RoleGuard role="admin">{children}</RoleGuard>;
}
