//Corrected version

// "use client";
// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { Home, LogOut, Menu, X } from "lucide-react";
// import toast from "react-hot-toast";
// import Logo from "@/components/common/Logo";
// import PageLoader from "@/components/common/PageLoader";
// import NotificationBell from "./NotificationBell";
// import StatusBadge from "@/components/common/StatusBadge";
// import { Avatar } from "@/components/layout/Navbar";
// import { authClient, useSession } from "@/lib/auth-client";
// import { clearTokenCache } from "@/lib/api";
// import { dashboardNav } from "@/lib/nav";

// export default function DashboardShell({ children }) {
//   const pathname = usePathname();
//   const router = useRouter();
//   const { data: session, isPending } = useSession();
//   const [open, setOpen] = useState(false);

//   useEffect(() => setOpen(false), [pathname]);
//   useEffect(() => {
//     if (!isPending && !session?.user) router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
//   }, [isPending, session, router, pathname]);

//   if (isPending || !session?.user) return <PageLoader label="Loading your dashboard..." />;

//   const user = session.user;
//   const role = user.role || "customer";
//   const nav = dashboardNav[role] || dashboardNav.customer;

//   async function logout() {
//     await authClient.signOut();
//     clearTokenCache();
//     toast.success("Logged out successfully.");
//     router.push("/");
//     router.refresh();
//   }

//   const isActive = (item) => (item.exact ? pathname === item.href : pathname.startsWith(item.href));

//   const sidebar = (
//     <div className="flex h-full flex-col bg-pine-900 text-pine-100">
//       <div className="flex h-16 items-center justify-between px-5">
//         <Logo light href="/" />
//         <button className="rounded-md p-1 hover:bg-pine-800 lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X className="h-5 w-5" /></button>
//       </div>
//       <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Dashboard">
//         {nav.map((item) => (
//           <Link key={item.href} href={item.href} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${isActive(item) ? "bg-turmeric-400 text-pine-900" : "text-pine-100 hover:bg-pine-800"}`}>
//             <item.icon className="h-5 w-5" /> {item.label}
//           </Link>
//         ))}
//       </nav>
//       <div className="border-t border-pine-800 p-3">
//         <Link href="/" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-pine-200 hover:bg-pine-800"><Home className="h-5 w-5" /> Back to website</Link>
//         <button onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-pine-200 hover:bg-pine-800"><LogOut className="h-5 w-5" /> Logout</button>
//       </div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-paper">
//       <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{sidebar}</aside>

//       {open && (
//         <div className="fixed inset-0 z-40 lg:hidden">
//           <div className="absolute inset-0 bg-pine-900/60" onClick={() => setOpen(false)} />
//           <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw]">{sidebar}</aside>
//         </div>
//       )}

//       <div className="lg:pl-64">
//         <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-line bg-white/95 px-4 backdrop-blur sm:px-6">
//           <button className="rounded-lg p-2 text-pine-800 hover:bg-pine-50 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu className="h-6 w-6" /></button>
//           <p className="hidden text-sm text-ink-soft lg:block">Welcome back, <strong className="text-pine-900">{user.name}</strong></p>
//           <div className="flex items-center gap-2 sm:gap-3">
//             <NotificationBell />
//             <div className="flex items-center gap-2.5 border-l border-line pl-3">
//               <Avatar user={user} size="h-9 w-9" />
//               <div className="hidden leading-tight sm:block">
//                 <p className="max-w-[140px] truncate text-sm font-semibold">{user.name}</p>
//                 <StatusBadge status={role} label={role === "manager" ? "Catering Manager" : role[0].toUpperCase() + role.slice(1)} />
//               </div>
//             </div>
//           </div>
//         </header>
//         <main className="p-4 sm:p-6">{children}</main>
//       </div>
//     </div>
//   );
// }

//Test
"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, LogOut, Menu, X } from "lucide-react";
import toast from "react-hot-toast";
import Logo from "@/components/common/Logo";
import PageLoader from "@/components/common/PageLoader";
import NotificationBell from "./NotificationBell";
import StatusBadge from "@/components/common/StatusBadge";
import { Avatar } from "@/components/layout/Navbar";
import { authClient, useSession } from "@/lib/auth-client";
import { api, clearTokenCache } from "@/lib/api";
import { dashboardNav } from "@/lib/nav";

export default function DashboardShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [open, setOpen] = useState(false);
  const [unreadMessages, setUnreadMessages] = useState(0);

  const user = session?.user;
  const role = user?.role || "customer";
  const isAdmin = role === "admin";

  const fetchUnreadCount = useCallback(async () => {
    if (!isAdmin) return;
    try {
      const res = await api.get("/admin/messages?limit=1");
      if (typeof res?.unread === "number") {
        setUnreadMessages(res.unread);
      }
    } catch {
      /* ignore sidebar poll errors */
    }
  }, [isAdmin]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [isPending, session, router, pathname]);

  useEffect(() => {
    if (!isAdmin) return;
    fetchUnreadCount();

    const interval = setInterval(fetchUnreadCount, 20000);
    const onUpdated = (e) => {
      const nextUnread = e?.detail?.unread;
      if (typeof nextUnread === "number") {
        setUnreadMessages(nextUnread);
      } else {
        fetchUnreadCount();
      }
    };

    window.addEventListener("messages:updated", onUpdated);
    return () => {
      clearInterval(interval);
      window.removeEventListener("messages:updated", onUpdated);
    };
  }, [isAdmin, fetchUnreadCount]);

  if (isPending || !session?.user) {
    return <PageLoader label="Loading your dashboard..." />;
  }

  const nav = dashboardNav[role] || dashboardNav.customer;

  async function logout() {
    await authClient.signOut();
    clearTokenCache();
    toast.success("Logged out successfully.");
    router.push("/");
    router.refresh();
  }

  const isActive = (item) =>
    item.exact ? pathname === item.href : pathname.startsWith(item.href);

  const sidebar = (
    <div className="flex h-full flex-col bg-pine-900 text-pine-100">
      <div className="flex h-16 items-center justify-between px-5">
        <Logo light href="/" />
        <button
          type="button"
          className="rounded-md p-1 hover:bg-pine-800 lg:hidden"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <nav
        className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
        aria-label="Dashboard"
      >
        {nav.map((item) => {
          const active = isActive(item);
          const showBadge =
            isAdmin &&
            item.href === "/dashboard/admin/messages" &&
            unreadMessages > 0;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                active
                  ? "bg-turmeric-400 text-pine-900"
                  : "text-pine-100 hover:bg-pine-800"
              }`}
            >
              <span className="flex items-center gap-3">
                <item.icon className="h-5 w-5 shrink-0" />
                <span>{item.label}</span>
              </span>

              {showBadge && (
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-bold leading-none ${
                    active
                      ? "bg-pine-900 text-white"
                      : "bg-chili-500 text-white"
                  }`}
                >
                  {unreadMessages > 99 ? "99+" : unreadMessages}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-pine-800 p-3">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-pine-200 hover:bg-pine-800"
        >
          <Home className="h-5 w-5" /> Back to website
        </Link>
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-pine-200 hover:bg-pine-800"
        >
          <LogOut className="h-5 w-5" /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-paper">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
        {sidebar}
      </aside>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-pine-900/60"
            onClick={() => setOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw]">
            {sidebar}
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-line bg-white/95 px-4 backdrop-blur sm:px-6">
          <button
            type="button"
            className="rounded-lg p-2 text-pine-800 hover:bg-pine-50 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
          <p className="hidden text-sm text-ink-soft lg:block">
            Welcome back, <strong className="text-pine-900">{user.name}</strong>
          </p>
          <div className="flex items-center gap-2 sm:gap-3">
            <NotificationBell />
            <div className="flex items-center gap-2.5 border-l border-line pl-3">
              <Avatar user={user} size="h-9 w-9" />
              <div className="hidden leading-tight sm:block">
                <p className="max-w-[140px] truncate text-sm font-semibold">
                  {user.name}
                </p>
                <StatusBadge
                  status={role}
                  label={
                    role === "manager"
                      ? "Catering Manager"
                      : role[0].toUpperCase() + role.slice(1)
                  }
                />
              </div>
            </div>
          </div>
        </header>
        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}