import Link from "next/link";
import { Home, ShieldX } from "lucide-react";

export const metadata = { title: "Access denied" };

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 text-center">
      <ShieldX className="h-14 w-14 text-chili-500" />
      <h1 className="mt-4 text-4xl font-extrabold">Access denied</h1>
      <p className="mt-2 max-w-md text-ink-soft">
        Your account does not have permission to open this page. If you think this is a mistake, please contact support.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/dashboard" className="btn-outline">Go to my dashboard</Link>
        <Link href="/" className="btn-primary">
          <Home className="h-4 w-4" /> Back to homepage
        </Link>
      </div>
    </main>
  );
}
