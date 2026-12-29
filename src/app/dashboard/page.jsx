"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import PageLoader from "@/components/common/PageLoader";
import { roleHome } from "@/lib/nav";

// /dashboard sends each person to the dashboard for their role.
export default function DashboardRedirect() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (isPending || !session?.user) return;
    router.replace(roleHome[session.user.role || "customer"] || roleHome.customer);
  }, [isPending, session, router]);

  return <PageLoader label="Opening your dashboard..." />;
}
