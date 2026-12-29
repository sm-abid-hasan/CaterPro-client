import Link from "next/link";
import { ConciergeBell } from "lucide-react";

export default function Logo({ light = false, href = "/" }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2.5" aria-label="CaterPro home">
      <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${light ? "bg-turmeric-400 text-pine-900" : "bg-pine-700 text-turmeric-300"}`}>
        <ConciergeBell className="h-5 w-5" />
      </span>
      <span className={`font-display text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-pine-900"}`}>
        CaterPro
      </span>
    </Link>
  );
}
