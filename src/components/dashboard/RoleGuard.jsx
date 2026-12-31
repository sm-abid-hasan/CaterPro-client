"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import PageLoader from "@/components/common/PageLoader";

export default function RoleGuard({ role, children }) {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const userRole = session?.user?.role || "customer";

  useEffect(() => {
    if (isPending) return;
    if (!session?.user) router.replace("/login");
    else if (userRole !== role) router.replace("/unauthorized");
  }, [isPending, session, userRole, role, router]);

  if (isPending || !session?.user || userRole !== role) return <PageLoader label="Checking your access..." />;
  return children;
}
