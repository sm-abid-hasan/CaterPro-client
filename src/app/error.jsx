"use client";
import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";

export default function GlobalError({ error, reset }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 text-center">
      <AlertTriangle className="h-14 w-14 text-chili-500" />
      <h1 className="mt-4 text-3xl font-bold">Something went wrong</h1>
      <p className="mt-2 max-w-md text-ink-soft">
        {error?.message || "An unexpected error happened."} Please try again.
      </p>
      <div className="mt-8 flex gap-3">
        <button onClick={reset} className="btn-outline">
          <RotateCcw className="h-4 w-4" /> Try again
        </button>
        <Link href="/" className="btn-primary">
          <Home className="h-4 w-4" /> Back to homepage
        </Link>
      </div>
    </main>
  );
}
