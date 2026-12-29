import Link from "next/link";
import { Handshake } from "lucide-react";

export default function PartnerCTA() {
  return (
    <section className="section bg-paper">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-turmeric-400 p-8 sm:p-12 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold text-pine-900 sm:text-4xl">Run a catering business? Grow with CaterPro.</h2>
            <p className="mt-3 text-pine-800">
              Publish your packages, receive booking requests and manage every event from one dashboard. Register, then our team will review and activate your partner account.
            </p>
          </div>
          <Link href="/register?type=partner" className="btn-primary shrink-0 px-6 py-3 text-base">
            <Handshake className="h-5 w-5" /> Become a Catering Partner
          </Link>
        </div>
      </div>
    </section>
  );
}
