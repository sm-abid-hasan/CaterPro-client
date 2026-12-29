import Link from "next/link";
import { Home, SearchX } from "lucide-react";
import Logo from "@/components/common/Logo";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 text-center">
      <Logo />
      <SearchX className="mt-10 h-14 w-14 text-pine-400" />
      <h1 className="mt-4 text-5xl font-extrabold">404</h1>
      <p className="mt-2 text-lg font-semibold text-pine-800">This page is not on the menu.</p>
      <p className="mt-2 max-w-md text-ink-soft">The page you are looking for may have moved or never existed.</p>
      <Link href="/" className="btn-primary mt-8">
        <Home className="h-4 w-4" /> Back to homepage
      </Link>
    </main>
  );
}
