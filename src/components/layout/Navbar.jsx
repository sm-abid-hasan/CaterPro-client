"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, LogOut, Menu, X, ChevronDown } from "lucide-react";
import toast from "react-hot-toast";
import Logo from "@/components/common/Logo";
import { authClient, useSession } from "@/lib/auth-client";
import { clearTokenCache } from "@/lib/api";
import { initials } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Catering Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const user = session?.user;

  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const close = (e) => menuRef.current && !menuRef.current.contains(e.target) && setMenuOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  async function handleLogout() {
    await authClient.signOut();
    clearTokenCache();
    toast.success("Logged out successfully.");
    router.push("/");
    router.refresh();
  }

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${isActive(link.href) ? "bg-pine-50 text-pine-800" : "text-ink-soft hover:bg-pine-50 hover:text-pine-800"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {isPending ? (
            <span className="h-9 w-24 animate-pulse rounded-lg bg-pine-100" />
          ) : user ? (
            <div className="relative" ref={menuRef}>
              <button onClick={() => setMenuOpen((o) => !o)} className="flex items-center gap-2 rounded-full border border-line py-1 pl-1 pr-3 hover:bg-pine-50" aria-haspopup="menu" aria-expanded={menuOpen}>
                <Avatar user={user} />
                <span className="max-w-[110px] truncate text-sm font-semibold">{user.name}</span>
                <ChevronDown className="h-4 w-4 text-ink-soft" />
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-line bg-white shadow-lift" role="menu">
                  <div className="border-b border-line px-4 py-3">
                    <p className="truncate text-sm font-semibold">{user.name}</p>
                    <p className="truncate text-xs text-ink-soft">{user.email}</p>
                  </div>
                  <Link href="/dashboard" className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-pine-50" role="menuitem">
                    <LayoutDashboard className="h-4 w-4" /> Dashboard
                  </Link>
                  <button onClick={handleLogout} className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-chili-600 hover:bg-chili-50" role="menuitem">
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="btn-outline">Login</Link>
              <Link href="/register" className="btn-primary">Register</Link>
            </>
          )}
        </div>

        <button className="rounded-lg p-2 text-pine-800 hover:bg-pine-50 md:hidden" onClick={() => setMobileOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={mobileOpen}>
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-line bg-white md:hidden">
          <nav className="container-page flex flex-col gap-1 py-3" aria-label="Mobile">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${isActive(link.href) ? "bg-pine-50 text-pine-800" : "text-ink-soft"}`}>
                {link.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-line pt-3">
              {user ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-3 px-1">
                    <Avatar user={user} />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{user.name}</p>
                      <p className="truncate text-xs text-ink-soft">{user.email}</p>
                    </div>
                  </div>
                  <Link href="/dashboard" className="btn-primary w-full"><LayoutDashboard className="h-4 w-4" /> Dashboard</Link>
                  <button onClick={handleLogout} className="btn-outline w-full"><LogOut className="h-4 w-4" /> Logout</button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <Link href="/login" className="btn-outline">Login</Link>
                  <Link href="/register" className="btn-primary">Register</Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Avatar({ user, size = "h-8 w-8" }) {
  const [failed, setFailed] = useState(false);
  if (user?.image && !failed) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={user.image} alt={user.name} onError={() => setFailed(true)} className={`${size} rounded-full object-cover`} />;
  }
  return (
    <span className={`${size} flex items-center justify-center rounded-full bg-pine-700 text-xs font-bold text-white`}>
      {initials(user?.name)}
    </span>
  );
}
