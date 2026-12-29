import RoleGuard from "@/components/dashboard/RoleGuard";

export default function ManagerLayout({ children }) {
  return <RoleGuard role="manager">{children}</RoleGuard>;
}
