"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import PageLoader from "@/components/common/PageLoader";

// Shows the page only if the logged-in user has the right role.
// While the session is loading we show a spinner, so refreshing never kicks you to /login by mistake.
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
