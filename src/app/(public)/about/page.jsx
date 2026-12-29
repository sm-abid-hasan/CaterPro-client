import Link from "next/link";
import { ChefHat, HeartHandshake, ShieldCheck, Utensils } from "lucide-react";

export const metadata = { title: "About Us" };

const values = [
  { icon: Utensils, title: "Menu first", text: "You should know exactly what food is included before you send a request." },
  { icon: ShieldCheck, title: "Fixed, fair prices", text: "One price per person. No quotations, no negotiation, no surprise charges." },
  { icon: HeartHandshake, title: "Pay after service", text: "Payment opens only after your event is marked completed by the caterer." },
  { icon: ChefHat, title: "Caterers we trust", text: "Catering managers are approved by our admin team before they can publish." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-pine-900 py-16 text-white">
        <div className="container-page max-w-3xl">
          <h1 className="text-4xl font-extrabold text-white sm:text-5xl">Catering should not take ten phone calls.</h1>
          <p className="mt-5 text-lg text-pine-100">
            CaterPro started with a simple frustration: planning food for a wedding, office event or family gathering meant comparing menus over chat, negotiating prices and chasing confirmations. We built one place where all of that is clear.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="section-title">What we do</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">
              CaterPro is an online platform that connects customers with professional catering businesses. Customers browse packages, read the full menu, submit their event details and track the booking. Caterers manage packages, requests and events from their own dashboard.
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Our Pay After Service model protects customers: the caterer accepts the booking first, delivers the event, and only then can the customer pay the full amount through a secure gateway.
            </p>
            <Link href="/packages" className="btn-primary mt-6">Explore catering services</Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {values.map((v) => (
              <li key={v.title} className="card p-5">
                <v.icon className="h-6 w-6 text-pine-600" />
                <h3 className="mt-3 text-base font-bold">{v.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
